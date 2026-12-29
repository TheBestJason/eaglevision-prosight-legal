t: Watch IP cameras live on a PC: ProSight for Windows
d: The Live page of ProSight for Windows: what the tiles, dots and words mean, high and low quality, jumping back five minutes, and why a picture is late.
h1: Live view
lede: All cameras on one page. Below each picture you see whether it is recording.
![live.png] The Live page with five cameras.
## buttons | The buttons above the pictures
![live-tools.png] The buttons at the top of the Live page.
| Button | What it does |
| **Layout** | [How the pictures are arranged](layouts). Shown with two or more cameras |
| **Full screen** | Fills the screen with the pictures. Esc leaves it |
| **Add camera** | [Adds a camera](add-a-camera) |
## bar | The line below a picture
![tile-bar.png] Name, what the recorder does, and the format of the video.
| Part | Meaning |
| Dot | Green: the camera answers. Red: it does not. Grey: not known yet |
| **Recording** | Every minute is being recorded |
| **Checking movement** | Something moves. It is kept only if one of the kinds you chose is recognised in it |
| **Recording movement** | Something moves, and it is being kept |
| **Waiting for movement** | Ready. The last seconds are held, so that the time before a movement is kept too |
| **Starting** | Connecting to the camera |
| **Not recording** | It should record and cannot. Hold the mouse over it to read why |
| **Paused** | The space or the limit is used up |
| **Not recording now** | Outside the times of its schedule |
| **Recording off** | **Do not record** is chosen |
| H264 · 1280×720 | Format and size of the camera's video. **transcoded**: converted for live view |
| **Settings** | Opens the [camera's settings](camera-settings) |
## picture | The buttons on a picture
Move the mouse over a picture to see them.
![tile.png] The buttons on a camera's picture.
| Button | What it does |
| **Sound off** / **Sound on** | [Listen to the camera](zoom-sound-and-pictures#sound) |
| **High quality** / **Low quality** | Shows what is used now. Click to change between main and sub stream. Only there if the camera has a sub stream |
| **Move** | [Turn the camera](turn-a-camera). Only there if the camera can turn |
| **Save picture** | [Saves what you see](zoom-sound-and-pictures#picture) |
| **Last 5 min** | Opens **Playback** five minutes ago. Only there while the camera records without a break |
| **Full screen** | Fills the screen with this camera. Esc leaves it |
| **+** and **−** | [Zoom](zoom-sound-and-pictures#zoom) |
![tile-continuous.png] A camera that records all the time also has the button Last 5 min.
**High quality** or **Low quality** is remembered on this PC for each camera. Cameras with H.265 start with low quality, all others with high.
## overlay | Words on a picture
| Words | Meaning |
| Loading stream…, Connecting… | The first picture is on its way. This can take some seconds |
| Reconnecting… | The connection broke. ProSight tries again by itself |
| Stream not available | The camera gives no video. See [Camera problems](camera-problems) |
| Waiting for the camera stream | The recorder is still connecting |
| Found at … | The camera has a new address and was found again |
## late | How late is the picture?
Live video is a little behind, usually by less than a second or two. If the top bar says **streaming (simple)**, it is one to two seconds more. Cameras with a long distance between key frames take longer until the first picture appears.
