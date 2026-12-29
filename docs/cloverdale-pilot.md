# Optiyou | Cloverdale pilot

The first test is whether a visitor can plan from home, find a station, handle a busy rack and finish with a trustworthy log. No account or gym integration is necessary to try the flow.

## What existing products demonstrate

These are documented features. Vendor descriptions establish precedent, but they do not establish which app produces better training results.

| Decision | Evidence | Application in Optiyou |
| --- | --- | --- |
| Make the floor part of the workout | [MapYourGym](https://www.mapyourgym.co.uk/) measures the site and pairs a 2D map with equipment videos. [Its App Store listing](https://apps.apple.com/gb/app/mapyourgym/id6758617601) describes next-exercise guidance. | Numbered interactive pins follow exercise order. The selected exercise focuses the floor and highlights the corresponding station. |
| Plan against actual inventory | [Fitbod](https://help.fitbod.me/hc/en-us/articles/360006335593-Editing-Workouts-in-Fitbod) filters replacements by equipment and supports changes mid-workout. | The planner limits choices to supported station and movement pairs. Verify the sample inventory before relying on it. |
| Preserve the saved program | [SmartGym](https://smartgymapp.com/releases/smartgym-7-4.html) offers offline alternatives for one session. A [Hevy user report](https://www.reddit.com/r/Hevy/comments/1vsgdbq/) describes losing programming details when replacing an exercise. | Preserve the target, completed sets and saved plan. Let users defer a movement if the fallback is unsuitable. |
| Put last time beside the set | [Hevy](https://www.hevyapp.com/features/track-exercises/) shows prior sets and [supports progress charts](https://www.hevyapp.com/features/exercise-performance/). [Strongkind Gym](https://apps.apple.com/au/app/strongkind-gym-machine-log/id6828467706) saves machine settings. | Match history on station and movement. Keep setup notes and personal records per station. |
| Separate occupancy from inventory | [SpotTimer](https://spottimer.com/) describes user claims. [GymTrackerTech](https://www.gymtrackertech.com/features/) describes equipment sensors. | Start with a local busy button that works for one member. Shared claims require a separate service. Sensor integration requires a gym partner. |
| Make equipment easy to identify | [Life Fitness Connect](https://support.lifefitness.com/hc/en-us/articles/25251119102487-Life-Fitness-Connect-App-New-Start-a-Workout-Fast) supports equipment QR codes and tap-to-start hardware. | Test printed short codes and QR links with facility permission after IDs are verified. They are not installed at this pilot. |

## What Surrey confirms

[Cloverdale Recreation Centre](https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre), 6188 176 Street, Surrey, BC. Facility phone 604-598-7960. Independent prototype. No City endorsement or data connection.

The City describes an 8,000 sq ft weight room on two levels, 72 cardio pieces, 20 strength pieces including two squat racks and SYNRGY 360, dumbbells through 70 lb, and a wellness room with 24 spin bikes, TRX and a power mill. Keep the wellness-room count separate until staff confirm which totals overlap. The City also lists a SCIFIT arm bike, a Dual Cable Cross, raised mat, medicine balls with straps, resistance bands and adaptive accessories.

The [fitness room photo](https://www.surrey.ca/sites/default/files/styles/16x9_1920w/public/2020-10/cloverdalereccentrefitnessroom.jpg?h=82f92a78&itok=SE7CLqs4) shows tall windows, an open aisle, a balcony and cable equipment. The [weight room photo](https://www.surrey.ca/sites/default/files/styles/16x9_1920w/public/2020-10/cloverdalereccentreweightroom.jpg?h=82f92a78&itok=IjKAv_Jh) shows SYNRGY 360. Photos give visual context only. No current machine coordinates, official station IDs, accessibility routes or live occupancy were established.

The map has 20 selectable stations across two illustrative cutaways. Numbered pins identify exercises in the current plan. Some represent equipment groups. Neither pin count nor illustrative background furnishings should be interpreted as an equipment count. All positions, doors, floor assignments and identifiers are provisional. The 2025 maintenance schedule lists benches, cable equipment, rows, chest presses, pulldowns and leg presses. Their current locations and configurations require confirmation. See the [walkthrough guide](walkthrough.md). Guides and starting targets are illustrative. Follow each external ACE or Mayo Clinic reference from the station sheet and validate it against the actual machine placard and staff instructions.

## Walkthrough and acceptance checks

1. Turn off sample statuses from **Cloverdale Rec**. Obtain a current floor plan and permission before taking equipment photographs or adding tags. Avoid capturing members. Use the inventory export as a working sheet.
2. Walk each level from a fixed landmark. Record zones, access between floors, approach space and accessible alternatives. Match each physical machine to a unique stable ID. Split grouped pins when counting individual machines. Record brand, model, weight range, increment, units, attachments, seat settings, adjustments, equipment condition and verification date.
3. Tap any machine. Use **Adjust on map** and tap or use the arrow keys to set its position. Save and reopen the planner. **Reset position** followed by **Save position** restores the current spot. The spot selector can also trade equipment between levels. Trading spots clears both custom positions. Export **Cloverdale Rec → Export floor survey (CSV)**. The file includes notes and adjusted coordinates in percent of the illustration, measured from the top left. Review before sharing. Extra units and precise coordinates currently require editing the catalog and schematic.
4. Have staff check the inventory, route and exercise instructions. Have a new visitor find each target from the entrance without staff hints. Log wrong turns, missing accessories and stale pin positions. Keep the draft label until the route and stations pass.
5. Test a first-choice rack, both racks busy, unavailable dumbbells and a machine out of service. Track time to the next usable station, rejected alternatives, sessions completed and errors in recalled sets. Compare against the visitor's usual routine. These are proposed tests, not measured results.

## Behaviour worth preserving

The example begins with a simulated busy R1. Choose R2, log a set, mark R2 busy and switch to a dumbbell squat. A second set is recorded under D1, with load per hand. The original plan starts at R1 next time. The exercise pattern is similar, while loading and technique differ. The app never assumes an equivalent load. When no suitable option exists, move to another planned exercise.

The prototype ranks the same exercise first, then indicated availability, same level and evidence for the equipment type. This ordering and the five-minute local status expiry are design choices for testing. Unknown status means check on arrival. An out-of-service flag persists until cleared. Turning off simulated data leaves personal reports intact. There is no ETA, location tracking, automatic occupancy detection or shared feed.

Before a larger pilot, add a staff-reviewed inventory editor with revision dates, model-specific demonstrations, backup and restore, and cross-device sync with explicit user controls. Only add shared availability after measuring report freshness and coverage. Always display the status source and age. Keep an offline manual swap available. Watch logging can follow once the phone workflow works well.

## Rendered equipment and brand assets

The plates and views are original illustrations. One view shows machine anatomy in the guide and another shows its orientation on the map. Models represent categories. No manufacturer match, floor dimensions or counts can be inferred from these illustrations. Keep scan measurements separate. Positions are only editable on the current device. The editor does not check every clearance or prevent overlap.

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
