import assert from "node:assert/strict";
import { test } from "node:test";
import { handleApiRequest } from "../src/http/api.ts";
import { withResponseHeaders } from "../src/http/responses.ts";

interface Run {
  sql: string;
  values: unknown[];
}

function waitlistDb(seed: Array<Record<string, unknown>> = []) {
  const rows = new Map<string, Record<string, unknown>>();
  for (const row of seed) {
    rows.set(String(row.email).toLowerCase(), row);
  }
  const runs: Run[] = [];

  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          return {
            async run() {
              runs.push({ sql, values });
              if (sql.includes("INSERT INTO waitlist_signups")) {
                const email = String(values[1]).toLowerCase();
                const existing = rows.get(email);
                rows.set(email, {
                  id: existing?.id ?? values[0],
                  email,
                  source: values[2],
                  status: "active",
                  referrer: values[3] ?? existing?.referrer ?? null,
                  utm_source: values[4] ?? existing?.utm_source ?? null,
                  utm_medium: values[5] ?? existing?.utm_medium ?? null,
                  utm_campaign: values[6] ?? existing?.utm_campaign ?? null,
                  cf_country: values[7] ?? existing?.cf_country ?? null,
                  created_at: existing?.created_at ?? "2026-12-28T00:00:00.000Z",
                  updated_at: "2026-12-28T00:00:00.000Z",
                  last_seen_at: "2026-12-28T00:00:00.000Z"
                });
              }
              return { success: true };
            },
            async first() {
              if (sql.includes("FROM waitlist_signups")) {
                return rows.get(String(values[0]).toLowerCase()) ?? null;
              }
              return null;
            },
            async all() {
              if (sql.includes("FROM waitlist_signups")) {
                return { results: [...rows.values()] };
              }
              return { results: [] };
            }
          };
        }
      };
    }
  };

  return { database, runs, rows };
}

function ctx() {
  return { waitUntil() {} } as unknown as ExecutionContext;
}

function post(body: unknown): Request {
  return new Request("https://optiyou.test/v1/waitlist", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
}

test("waitlist signup stores a normalized email with its campaign tags and handles repeats", async () => {
  const db = waitlistDb();
  const env = { DB: db.database } as unknown as Env;

  const first = await handleApiRequest(post({
    email: " Founder+Test@Example.COM ",
    source: "landing_page",
    referrer: "https://example.com/",
    utmSource: "youtube",
    utmMedium: "short",
    utmCampaign: "launch"
  }), env, ctx());
  assert.equal(first.status, 201);
  const firstBody = await first.json() as { alreadyJoined: boolean; signup: { email: string } };
  assert.equal(firstBody.alreadyJoined, false);
  assert.equal(firstBody.signup.email, "founder+test@example.com");

  const insert = db.runs.find((run) => run.sql.includes("INSERT INTO waitlist_signups"));
  assert.ok(insert);
  assert.deepEqual(insert.values.slice(1, 7), [
    "founder+test@example.com", "landing_page", "https://example.com/", "youtube", "short", "launch"
  ]);

  const second = await handleApiRequest(post({ email: "founder+test@example.com" }), env, ctx());
  assert.equal(second.status, 200);
  assert.equal((await second.json() as { alreadyJoined: boolean }).alreadyJoined, true);
  assert.equal(db.rows.size, 1);
});

test("waitlist signup rejects a missing or malformed email and stores nothing", async () => {
  for (const body of [{}, { email: "" }, { email: "not-an-email" }, { email: 42 }, "text"]) {
    const db = waitlistDb();
    const response = await handleApiRequest(post(body), { DB: db.database } as unknown as Env, ctx());
    assert.equal(response.status, 400);
    assert.equal(db.runs.length, 0);
  }
});

test("admin waitlist list and CSV export are gated by the admin token", async () => {
  const db = waitlistDb([{
    id: "waitlist-one",
    email: "founder@example.com",
    source: "landing_page",
    status: "active",
    referrer: null,
    utm_source: "youtube",
    utm_medium: null,
    utm_campaign: null,
    cf_country: "CA",
    created_at: "2026-12-28T10:00:00.000Z",
    updated_at: "2026-12-28T10:00:00.000Z",
    last_seen_at: "2026-12-28T10:00:00.000Z"
  }]);
  const env = { ADMIN_API_TOKEN: "admin-secret", DB: db.database } as unknown as Env;
  const url = "https://optiyou.test/v1/admin/waitlist";

  const denied = await handleApiRequest(new Request(url), env, ctx());
  assert.ok(denied.status === 401 || denied.status === 403);

  const headers = { "x-optiyou-admin-token": "admin-secret" };
  const list = await handleApiRequest(new Request(url, { headers }), env, ctx());
  assert.equal(list.status, 200);
  const listBody = await list.json() as { signups: Array<{ email: string; utmSource?: string }> };
  assert.equal(listBody.signups[0].email, "founder@example.com");
  assert.equal(listBody.signups[0].utmSource, "youtube");

  const csv = await handleApiRequest(new Request(`${url}?format=csv`, { headers }), env, ctx());
  assert.equal(csv.status, 200);
  assert.match(csv.headers.get("content-type") ?? "", /text\/csv/);
  assert.match(await csv.text(), /"founder@example.com"/);
});

test("admin and API responses ask search engines not to index them; the home page does not", () => {
  const tagFor = (path: string) =>
    withResponseHeaders(new Response("ok"), new URL(`https://optiyou.test${path}`)).headers.get("x-robots-tag");

  assert.equal(tagFor("/admin/"), "noindex");
  assert.equal(tagFor("/admin/admin.js"), "noindex");
  assert.equal(tagFor("/v1/waitlist"), "noindex");
  assert.equal(tagFor("/"), null);
  assert.equal(tagFor("/sitemap.xml"), null);
});
