t: Use a camera's own ONVIF events: ProSight for Windows
d: Let ProSight for Windows note what an ONVIF camera notices itself: movement, people, vehicles, a doorbell. How to switch it on, what is read, what is not.
h1: What the camera notices itself
lede: Many cameras recognise movement, people or vehicles on their own. ProSight can listen to them over ONVIF and note it beside its own events.
## on | Switch it on
1. Set up the detection inside the camera, in the maker's app or on the camera's page.
2. In ProSight, open the camera's **Settings**.
3. Tick **Also note what the camera notices itself** and choose **Save**.
![own-events.png] The switch appears only if the camera offers events over ONVIF.
If the switch is missing, enter the [ONVIF port](camera-settings#connection), choose **Ask the camera again**, and open the window once more.
## read | What is read
| From the camera | Shown in Events |
| Movement | "Movement, noticed by the camera" |
| A person, a vehicle, an animal | "Person, noticed by the camera" and so on |
| A doorbell or visitor | "Somebody at the door" |
| Its own line or area | As crossing a line or entering an area |
Messages about sound or about somebody tampering with the camera are not read.
![event-camera.png] A vehicle that the camera itself reported.
## how | How it is handled
- The camera decides what it reports. ProSight does not check it, so the sensitivity and "how sure" settings of ProSight have no effect on it.
- Interruptions of less than 5 seconds are joined into one event. An event is ended after 10 minutes at the latest.
- If the connection breaks, ProSight tries again after 5 seconds, then with longer pauses of up to 5 minutes. After a refused password it waits 30 minutes, so that the camera does not lock.
- In **Events**, choose **Noticed by the camera itself** to see only these.
> This depends on how well the camera follows the ONVIF standard. Some cameras offer events and never send any. Walk past the camera and look into **Events** before you rely on it.
