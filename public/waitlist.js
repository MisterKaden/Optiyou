// Landing-page waitlist form. Posts to /v1/waitlist and reports the result inline.
(function () {
  var form = document.getElementById("waitlist-form");
  var status = document.getElementById("waitlist-status");
  if (!form || !status || !window.fetch) {
    return;
  }

  var emailInput = form.querySelector('input[name="email"]');
  var trap = form.querySelector('input[name="company"]');
  var button = form.querySelector('button[type="submit"]');

  function say(message, kind) {
    status.textContent = message;
    status.setAttribute("data-kind", kind);
  }

  function campaignValue(params, name) {
    var value = params.get(name);
    return value ? value.slice(0, 120) : undefined;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = (emailInput.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      say("Enter a valid email.", "error");
      emailInput.focus();
      return;
    }

    // Filled only by automated form fillers; pretend it worked and store nothing.
    if (trap && trap.value) {
      say("You're on the list.", "ok");
      return;
    }

    var params = new URLSearchParams(window.location.search);
    button.disabled = true;
    say("Adding you...", "pending");

    fetch("/v1/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: email,
        source: "landing_page",
        referrer: document.referrer || undefined,
        utmSource: campaignValue(params, "utm_source"),
        utmMedium: campaignValue(params, "utm_medium"),
        utmCampaign: campaignValue(params, "utm_campaign")
      })
    })
      .then(function (response) {
        return response.json().then(function (body) {
          return { ok: response.ok, body: body };
        });
      })
      .then(function (result) {
        if (!result.ok) {
          var message = result.body && result.body.error && result.body.error.message;
          say(message || "That didn't work. Try again in a minute.", "error");
          return;
        }
        say(result.body.alreadyJoined ? "You're already on the list." : "You're on the list.", "ok");
        form.reset();
      })
      .catch(function () {
        say("That didn't work. Check your connection and try again.", "error");
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
