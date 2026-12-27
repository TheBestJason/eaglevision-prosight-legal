t: Control a PTZ camera and presets: ProSight for Windows
d: Turn and zoom a PTZ camera over ONVIF with ProSight for Windows: arrows, speed, stop, saved positions, and what the messages about user and port mean.
h1: Turn a camera (PTZ)
lede: Cameras with a motor can be turned and zoomed over ONVIF, and sent to positions saved in the camera.
## needs | What it needs
- A camera that can turn or zoom, with ONVIF switched on.
- The right **ONVIF port** in the [camera's settings](camera-settings#connection).
- A user of the camera who may move it. Some cameras want an operator or administrator for this.
**Move** then appears on the camera's picture. On another device it is there only for people who may change cameras.
## move | Move it
![ptz.png] A camera with the panel for turning open.
![ptz-panel.png] Arrows, zoom, speed, and the positions saved in the camera.
| Control | What it does |
| Eight arrows | Turn while you hold them down, with the mouse or with Space or Enter |
| **■** | Stops at once |
| **+** and **−** | Zoom with the lens, while you hold them |
| **Speed** | **Slow**, **Medium** (default) or **Fast** |
| **Move** | Opens and closes the panel |
The camera stops when you let go, when the window loses the focus, or when the page is hidden. The camera is also told to stop by itself after 3 seconds, in case the connection breaks.
## positions | Saved positions
| To | Do this |
| Go to a position | **Go** beside its name |
| Save where it points now | Type a name of up to 40 characters, choose **Save**, then **Save it** |
| Delete a position | **Delete** beside it, then **Delete it** |
![ptz-save.png] Saving a position asks once more, because it is stored in the camera.
Positions are kept **in the camera**, not on the PC. Every other program that uses the camera sees them, and loses them when you delete them. Positions without a name are shown as "Position 1" and so on.
![ptz-delete.png] Deleting a position also asks once more.
## effects | What turning does to recording
- A turning picture counts as movement, so an event may be recorded.
- Zones and lines are drawn on the picture, not on the ground. They fit only while the camera points where it pointed when you drew them. Use a camera that stays in one place for rules and counting.
## messages | Messages
| Message | What to do |
| This camera does not say that it can be moved | It is a fixed camera, or its ONVIF user lacks the right |
| This camera does not move that way | For example, it can turn but not zoom |
| The camera did not accept this user name and password for ONVIF | Some cameras have a separate user for ONVIF. Create it with the same name and password |
| Enter the ONVIF port of the camera first | Open the camera's **Settings**, **Connection** |
| The camera did not confirm that it stopped | Look at the picture, and press **■** again |
There is no automatic tour from position to position, and no following of people.
