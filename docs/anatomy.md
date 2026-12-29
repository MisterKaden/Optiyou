# Optiyou anatomy viewer

Open **Anatomy in motion** in Guide or Plans. Select a movement study, the whole figure or a muscle group. Drag or use arrow keys to rotate. Pinch or use the zoom buttons. Tap the model to identify visible structures. The layer selector shows the supporting anatomy, an isolated selection or bones. On supported views, the highlighted area connects to training or recovery. Selection indicates anatomy, never exercise intensity or a personalized diagnosis.

## Provenance and limitations

BodyParts3D, © The Database Center for Life Science, licensed under [CC Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). See the [archive terms](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html), [licence update](https://dbarchive.biosciencedbc.jp/update_histories/180), [dataset](https://doi.org/10.18908/lsdba.nbdc00837-000), [Mitsuhashi et al. (2009)](https://doi.org/10.1093/nar/gkn613) and [Kevin Moerman’s STL conversion](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D). No endorsement is implied.

The viewer uses 195 selected 3.0 meshes from a single male reference. The atlas mirrors right-side structures and uses the axial elements once. It omits the skull, organs and many small structures. Full-body views show selected layers. Some regions represent a training emphasis within a larger muscle. For example, the mid and lower chest use sternocostal and abdominal fibres of pectoralis major as visual landmarks.

We processed the geometry with windowed sinc smoothing, quadric reduction and coordinate quantization to 1/16 mm. That storage step does not measure anatomical accuracy. Mesh coordinates remain in source space, with positive Z superior, negative X on the anatomical right and negative Y anterior. The six atlas scripts store triangle indices and coordinates as delta-coded integers. The embedded renderer projects actual triangles using an orthographic camera, a depth buffer, a picking buffer and screen-space contact shading. There is no runtime model download or tracking.

## Motion model

The six studies use right-side geometry. Approximate shoulder and hip centres come from robust sphere fits on the medial humeral head and superior femoral head. The elbow pivot and oblique hinge axis are estimates from the distal humerus and radial head. Values are millimetres in mesh coordinates. Arcs are demonstration offsets from the source pose, never clinical motion targets.

| Study | Reference centre | Simplification |
| --- | --- | --- |
| Shoulder outward and inward turn | −161.26, −71.10, 1325.49 | Axial rotation around the upper arm. Scapula fixed. |
| Upper arm abduction | Same shoulder centre | Small arc around the front-to-back axis. No scapular rhythm. |
| Flexion and extension of the elbow | −211, −67, 1055 | Fixed hinge with constant forearm rotation. |
| Hip abduction | −81.52, −93.01, 820.11 | Fixed pelvis. No load or stance simulation. |

Bones are rigid. Soft-tissue movement uses per-vertex blending, with distal anchor displacements for the elbow flexors. There is no muscle force, tendon contact, wrapping, collision or joint translation solver. Mesh overlap and gaps are possible, especially in motion and in deeper layers. The study is educational. Anatomical and clinical review is still needed before using it for rehabilitation decisions.

Reference checks cover [rotator cuff](https://www.ncbi.nlm.nih.gov/books/NBK441844/), [shoulder movement](https://www.ncbi.nlm.nih.gov/books/NBK537018/), [biceps](https://www.ncbi.nlm.nih.gov/books/NBK519538/), [brachialis](https://www.ncbi.nlm.nih.gov/books/NBK551630/), [triceps](https://www.ncbi.nlm.nih.gov/books/NBK536996/) and [gluteus medius](https://www.ncbi.nlm.nih.gov/books/NBK557509/).

## Checks

Run `node --test checks/gym.test.cjs` from the repository root. It checks mesh indices and finite coordinates, the guide-to-model mapping, visible targets at the default angles, the fixed joint pivots, rigid distances, motion direction and the iOS resource manifests. The browser path is shared with the bundled WKWebView. An iPhone build and clinical sign-off are separate from these checks.
