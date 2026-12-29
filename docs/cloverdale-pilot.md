# Optiyou | Cloverdale pilot

The first test is whether a visitor can plan from home, find a station, swap an exercise and finish with a trustworthy log. No account or gym integration is necessary to try the flow.

## What existing products demonstrate

These are documented features. Vendor descriptions establish precedent, but they do not establish which app produces better training results.

| Decision | Evidence | Application in Optiyou |
| --- | --- | --- |
| Make the floor part of the workout | [MapYourGym](https://www.mapyourgym.co.uk/) measures the site and pairs a 2D map with equipment videos. [Its App Store listing](https://apps.apple.com/gb/app/mapyourgym/id6758617601) describes next-exercise guidance. | Numbered interactive pins follow exercise order. The selected exercise focuses the floor and highlights the corresponding station. |
| Plan against actual inventory | [Fitbod](https://help.fitbod.me/hc/en-us/articles/360006335593-Editing-Workouts-in-Fitbod) filters replacements by equipment and supports changes mid-workout. | The planner limits choices to supported station and movement pairs. Verify the sample inventory before relying on it. |
| Preserve the saved program | [SmartGym](https://smartgymapp.com/releases/smartgym-7-4.html) offers offline alternatives for one session. A [Hevy user report](https://www.reddit.com/r/Hevy/comments/1vsgdbq/) describes losing programming details when replacing an exercise. | Preserve the target, completed sets and saved plan. Let users defer a movement if the fallback is unsuitable. |
| Put last time beside the set | [Hevy](https://www.hevyapp.com/features/track-exercises/) shows prior sets and [supports progress charts](https://www.hevyapp.com/features/exercise-performance/). [Strongkind Gym](https://apps.apple.com/au/app/strongkind-gym-machine-log/id6828467706) saves machine settings. | Match history on station and movement. Keep setup notes and personal records per station. |
| Make equipment easy to identify | [Life Fitness Connect](https://support.lifefitness.com/hc/en-us/articles/25251119102487-Life-Fitness-Connect-App-New-Start-a-Workout-Fast) supports equipment QR codes and tap-to-start hardware. | Test printed short codes and QR links with facility permission after IDs are verified. They are not installed at this pilot. |

## What Surrey confirms

[Cloverdale Recreation Centre](https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre), 6188 176 Street, Surrey, BC. Facility phone 604-598-7960. Independent prototype. No City endorsement or data connection.

The City describes an 8,000 sq ft weight room on two levels, 72 cardio pieces, 20 strength pieces including two squat racks and SYNRGY 360, dumbbells through 70 lb, and a wellness room with 24 spin bikes, TRX and a power mill. Keep the wellness-room count separate until staff confirm which totals overlap. The City also lists a SCIFIT arm bike, a Dual Cable Cross, raised mat, medicine balls with straps, resistance bands and adaptive accessories.

The [fitness room photo](https://www.surrey.ca/sites/default/files/styles/16x9_1920w/public/2020-10/cloverdalereccentrefitnessroom.jpg?h=82f92a78&itok=SE7CLqs4) shows tall windows, an open aisle, a balcony and cable equipment. The [weight room photo](https://www.surrey.ca/sites/default/files/styles/16x9_1920w/public/2020-10/cloverdalereccentreweightroom.jpg?h=82f92a78&itok=IjKAv_Jh) shows SYNRGY 360. Photos give visual context only. No current machine coordinates, official station IDs, accessibility routes or live occupancy were established.

The map has 20 selectable stations across two illustrative cutaways. Numbered pins identify exercises in the current plan. Some represent equipment groups. Neither pin count nor illustrative background furnishings should be interpreted as an equipment count. All positions, doors, floor assignments and identifiers are provisional. The 2025 maintenance schedule lists benches, cable equipment, rows, chest presses, pulldowns and leg presses. Their current locations and configurations require confirmation.

### Historical records

- [Main floor and upper floor, City tender attachment, PDF pages 90–92](https://www.surrey.ca/sites/default/files/media/tender_docs/ADD%202021-031%20-%20Addendum%20No.%202.pdf#page=90)
- [2025 fitness maintenance schedule, Cloverdale, PDF page 32](https://www.surrey.ca/sites/default/files/media/tender_docs/RFQ-2025-038-Fitness-Equipment-Maintenance-and-Repairs.pdf#page=32)
- [2020 maintenance list, Schedule A-9, pages 37–38](https://www.surrey.ca/sites/default/files/media/tender_docs/RFQ%202020-054%20-%20Fitness%20Equipment%20Maintenance.pdf#page=37)

Treat these as historical building and inventory records. A maintenance contract does not establish the location of a specific machine. The owner supplies updated footage separately. Review labels and placement against that material before changing the static assets. Do not publish identifiable bystanders or use recordings to infer machine activity.

## Member acceptance checks

1. Find a movement in Guide and open its station. Check the guidance against the actual placard and staff instructions.
2. Save a personal setup note, reload, then confirm it appears only on the same device.
3. Save a rotation, choose a session, log a set and confirm another session cannot replace it during training.
4. Verify the exercise, units and station in History after a swap. See the [training reference](training-guide.md) for training goals and how exercise targets work.

## Behaviour worth preserving

Start at R1. Choose R2, log a set and switch to a dumbbell squat. A second set is recorded under D1, with load per hand. The original plan starts at R1 next time. The app never assumes an equivalent load. Do later focuses the next unfinished exercise.

The planner ranks the same exercise first, then the same floor and City evidence for the equipment type. The same options appear regardless of other members. Earlier pilot reports are dropped when existing workout data is next saved.

Keep exercise suggestions independent of machine occupancy. A future staff-reviewed inventory should include revision dates and model-specific demonstrations.

## Rendered equipment and brand assets

The plates and views are original illustrations. One view shows machine anatomy in the guide and another shows its orientation on the map. Models represent categories. No manufacturer match, floor dimensions or counts can be inferred from these illustrations. Update the shared static layout after the owner verifies placements.

Regenerate with Blender 4.3 and ImageMagick from the repository root.

```sh
mkdir -p /tmp/opti
STUDIO=/tmp/opti blender -b -t 8 -P tools/studio.py -- floor balcony equipment catalog
for view in floor balcony; do convert /tmp/opti/$view.png -quality 85 public/gym-$view-2.webp; done
for view in equipment catalog; do convert /tmp/opti/$view.png -quality 92 public/gym-$view-2.webp; done
python3 tools/placement.py
inkscape public/gym-2.svg -w 1024 -o /tmp/opti/icon.png
convert /tmp/opti/icon.png -alpha off PNG24:ios/Optiyou/Assets.xcassets/AppIcon.appiconset/Optiyou.png
```

The placement script prints the model and position rules for the stylesheet. Keep the atlas order aligned with the station IDs. Bump filenames and references when shipping revised immutable assets.
