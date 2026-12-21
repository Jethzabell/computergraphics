# Computer Graphics Lab

Original COMP4046 exercises by Jethzabell Medina, with a responsive directory linking all six Canvas and WebGL demos.

From the repository root:

    python -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/. Use HTTP rather than opening the HTML file directly: some demos load images or models as separate resources. The legacy 3D demos require WebGL; use a keyboard for the maze. The image-processing pages still use their original Bootstrap and jQuery navigation.

Check local links, same-page anchors, and case-sensitive asset names:

    python check_assets.py

Maze controls use keyboard focus (Tab or click), with buttons for camera/goal. Run keyboard regression tests with node --test maze-controls.test.cjs.

## Vendored dependencies

- [lil-gui 0.21.0](https://lil-gui.georgealways.com/) replaces the old dat.GUI copies. Its MIT license is in vendor/.
- [gl-matrix 3.4.4](https://github.com/toji/gl-matrix/tree/v3.4.4) replaces 2.2.2 in the matrix and robot demos. Its MIT license is in vendor/.
- The maze still uses Three.js r71 and its matching loaders, which are coupled to the original geometry and model import APIs.
- The image-processing pages retain their legacy Bootstrap 3.1.1 and jQuery 2.0.2 navigation. These were not modernized in this pass.
