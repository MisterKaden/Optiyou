# Cloverdale walkthrough pilot

## Survey sources

| Source | Use in Optiyou |
|---|---|
| [Main floor and upper floor, City tender attachment, PDF pages 90–92](https://www.surrey.ca/sites/default/files/media/tender_docs/ADD%202021-031%20-%20Addendum%20No.%202.pdf#page=90) | Historical building context. The evacuation drawings carry December 2010 dates. Do not infer equipment coordinates, current exits or accessible routes from these records. |
| [2025 fitness maintenance schedule, Cloverdale, PDF page 32](https://www.surrey.ca/sites/default/files/media/tender_docs/RFQ-2025-038-Fitness-Equipment-Maintenance-and-Repairs.pdf#page=32) | The review screen lists all 38 lines, totalling 114 maintenance items. Counts include benches, racks and individual multi-station components. |
| [2020 maintenance list, Schedule A-9, pages 37–38](https://www.surrey.ca/sites/default/files/media/tender_docs/RFQ%202020-054%20-%20Fitness%20Equipment%20Maintenance.pdf#page=37) | Historical vocabulary for labels including Keiser M3, Octane PRO4700 and Cybex Arc Trainer. The 2020 list cannot establish a current model. |
| [Facility information](https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre) | Current overview, phone and photos. Surrey lists two squat racks. The maintenance scope lists one full rack and two half racks. Confirm function and count in person. |

## Camera-free walkthrough

1. Open **Surveys → New camera-free sketch**. Choose the level. Include the facing landmark in the zone name, such as “Racks facing the windows”.
2. Tap the grid at each machine’s relative position. Save a separate entry for every physical unit. Enter the type, manufacturer and model if legible. Leave other fields blank. Keep people and their activities out of all survey fields.
3. Tap a pin to correct it. A checked link can show label details in the station guide. Positions are relative and do not change the illustrated planner automatically.
4. Use **Export survey JSON** for each zone before closing. Save the files locally for review. Drafts otherwise live in this browser or app and can be lost if its storage is cleared. Imports reset verification and station links. The app does not automatically upload anything.

## Before an optional camera scan

Call Cloverdale Recreation Centre at 604-598-7960. Request the latest two-level fitness floor plan for members and an equipment inventory with model names, ideally without serial numbers. Ask about permission to adapt the layout, a staff-supervised empty time, and whether the [Surrey Film Office](https://www.surrey.ca/business-economy/filming-in-surrey) requires a permit for an app survey. An example request follows.

> I’m developing Optiyou, a gym planner that helps members find equipment and learn its setup. Could you share a current member-facing fitness floor plan for both levels, plus a list of machine makes and models? Could we arrange a short, supervised walkthrough of the empty fitness areas to map equipment and read labels? The scan would run on-device without audio. I would like to confirm any permits and review requirements for publishing the resulting map before we proceed.

Follow [Surrey’s fitness rules](https://www.surrey.ca/parks-recreation/recreation-programs/fitness-wellness-programs) and [code of conduct](https://www.surrey.ca/parks-recreation/activities-registration/admissions-passes/code-of-conduct). Avoid people, including mirror reflections. No camera use in washrooms or change rooms. Stop if anyone enters the frame. Keep incidental footage private and discard it. There is no automated person removal.

## Capture and review

1. Use a physical iPhone running iOS 17 or newer. Open Surveys → Scan an empty zone. Temporary video is off by default. Choose the level and a short zone name. The browser has a synthetic sample under Floor surveys and City inventory.
2. Face an identifiable landmark and hold the phone upright. Start a separate pass for each zone. Each pass has its own origin and a three-minute cap. Overlap at landmarks for manual comparison. Do not walk backwards.
3. Pause near each machine. Centre the placard, brand and model code in turn. Hold each steady for a couple of seconds. Mark unlabelled machines manually. Repeat for adjacent identical units. Avoid capturing personal identifiers.
4. If you deliberately enabled a temporary clip in an approved empty area, stop and export the silent MOV before closing if needed. The movie is a temporary reference. The survey is calculated from live AR frames and label observations. Raw text samples are processed in memory and the saved JSON contains the extracted suggestions, path, surfaces, pins and review fields.
5. Correct drafts, split or delete accidental duplicates and place unlocated entries. Check the actual model field or confirm with staff. A checked link adds the reviewed details to a workout station without changing the preset floor map. Export JSON to transfer a pass to another device. Imports clear station links and checks so they can be matched again.

## Technical limits

- ARKit reports a path and candidate vertical surfaces in local metres. A surface can be a mirror or machine. The scan is not a building plan. Multiple passes do not automatically register to each other. No navigation claims should be based on this pilot.
- LiDAR depth under the centre reticle estimates a label position. Optical tracking alone leaves equipment positions blank. Thin rails, occlusion, glass and reflected equipment warrant particular care.
- Apple Vision reads label text. Local matching proposes types and makes from a limited vocabulary. A model requires an explicit model field or visible recognised code. The pilot has no general shape classifier, serial lookup or video upload service. Older Camera app clips lack the synchronous capture stream this implementation expects.
- Before releasing, run the native build on LiDAR and non-LiDAR devices. Check denied camera access, interruption, temporary clip cleanup, device rotation, offline saves, JSON round trips and editing during an active workout. Compare a ten-station pass with a manual count, two adjacent identical machines, a missing label and a reflective surface. Record missed and duplicate machines, incorrect exact model claims, distance errors and time to review.

## Engineering references

[ARKit scene depth](https://developer.apple.com/documentation/arkit/arframe/scenedepth) · [Plane boundaries](https://developer.apple.com/documentation/arkit/arplanegeometry/boundaryvertices-6nbee) · [Vision text recognition](https://developer.apple.com/documentation/vision/vnrecognizetextrequest) · [RoomPlan scale considerations](https://developer.apple.com/videos/play/wwdc2023/10192/)
