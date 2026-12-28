t: Rename, remove or replace a camera: ProSight for Windows
d: How to rename or remove a camera in ProSight for Windows, what happens to its recordings, and what to do after a new camera password, address or device.
h1: Rename, remove or replace a camera
lede: Removing a camera does not delete its recordings. They stay on the disk and in Playback.
## rename | Rename
1. Open the camera's **Settings**.
2. Change **Name** and choose **Save**.
Cameras are sorted by name in **Live**. To choose the order yourself, put numbers in front, such as "1 Front door". New recordings go to a folder with the new name. Older files stay in the folder with the old name. ProSight finds both.
## pause | Stop a camera for a while
Choose **Do not record**, and take the tick off **Mark movement on the timeline** if you do not want events either. Live view goes on. There is no need to remove the camera.
## remove | Remove
1. Open the camera's **Settings**.
2. Choose **Remove camera** and confirm.
![camera-foot.png] Remove camera is on the left, at the bottom of the window.
| What | After removing |
| Recordings | Stay on the disk. In **Playback** the camera is shown with "(removed)" |
| Space and age limits | Still apply. Old files are cleared like those of any other camera |
| Protected recordings and exported clips | Stay |
| Settings and rules of the camera | Are gone |
| The camera itself | Is not changed |
To get rid of the recordings too, [delete them in Playback](protect-and-delete#delete).
## new | New password, new address or a new device
In version 0.7.0 the address and the password of a camera are set when it is added.
1. Write down the settings and rules you want to keep.
2. Remove the camera.
3. [Add it again](add-a-camera) with the new details, and set it up as before.
In **Playback** you then have two entries: the earlier camera, marked "(removed)", and the new one.
If only the **address** has changed, wait a minute first. A camera that is known by its ONVIF identity is searched for after three failed checks, and the tile then says "Found at" with the new address.
