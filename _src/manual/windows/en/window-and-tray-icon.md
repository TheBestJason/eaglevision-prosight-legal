t: The window and the tray icon: ProSight for Windows
d: What the top bar of ProSight for Windows shows, what its coloured dots mean, how to close the window while recording, and how to stop recording for good.
h1: The window and the icon beside the clock
lede: Closing the window does not stop recording. The icon beside the clock is the program; the window only looks at it.
## bar | The top bar
![top-bar.png] The top bar with the six pages on the left and the state on the right.
| Page | What it is for |
| **Live** | [Watch the cameras](live-view), add them, open their settings |
| **Playback** | [Play recordings](playback) on a timeline, save and protect them |
| **Events** | [What moved](events), and [what went wrong](problems) |
| **Counting** | [How many went in and out](counting-page) {P} |
| **Settings** | [Disk space, movement, detection, network](settings-reference) |
| **Account** | [Signing in](account) and the [subscription](subscription) |
## dots | The coloured dots
| Sign | Green | Another colour |
| **backend** | The recorder answers | Red: the window cannot reach the recorder. ProSight starts it again by itself. If it stays red, quit and start ProSight again |
| **streaming** | Live video comes the quick way | Amber, with the words **streaming (simple)**: a part called mediamtx is not running. Live view still works, one to two seconds later. Hold the mouse over it to read why |
| The name of an encoder | H.265 cameras are converted for live view by the graphics hardware | Amber: the processor does it, which is more work for the PC |
| **v0.7.0** | The version. Hold the mouse over it for details | |
The state is read again every 10 seconds. The dots say nothing about single cameras. Those have [a dot of their own](live-view#bar).
## warning | The banner
When something about the disk needs your attention, a line appears under the top bar on every page. It stays until the cause is gone.
![warning.png] A warning about the disk, and live video by the simple way.
| The banner says | What to do |
| The recording folder is not available | Connect the disk again. Recording goes on when it is back |
| Recording has stopped: the space is full, and it is set to stop rather than delete the oldest | Give it more space, delete recordings, or choose **Delete the oldest recordings** |
| Recording is paused: the disk has less than 10 GB free and there is nothing left to clear | Free some space on the disk, or stop protecting old recordings |
| Recordings use more than the limit, and everything left is protected or in use | Stop protecting what you no longer need, or raise the limit |
## tray | The icon beside the clock
Windows often hides new icons. Click the small arrow beside the clock, and drag the ProSight icon to the taskbar if you want to see it all the time.
| Action | What it does |
| Click the icon | Opens the window |
| Right-click, **Open ProSight** | The same |
| Right-click, **Quit and stop recording** | Finishes the files being written, which takes up to 15 seconds, and ends the program. Nothing is recorded until you start it again |
| Hold the mouse over it | Shows the name, and "finishing recordings…" or "not recording" when that is so |
## close | Closing the window
Close the window as usual with the X. The first time a notice says "ProSight is still recording". Live video stops being decoded while the window is closed, which saves work. Recording, detection and notices go on.
Only one copy of ProSight runs at a time. Starting it again brings the window of the running copy to the front.
## trouble | If the recorder itself fails
The recorder runs apart from the window. If it ends unexpectedly, ProSight starts it again, at first after two seconds and then with longer pauses of up to a minute. If that fails twice in a row, Windows shows the notice "ProSight is not recording". The reason is in the [log](files-and-log#log).
