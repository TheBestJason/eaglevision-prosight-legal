t: Main stream and sub stream explained: ProSight for Windows
d: What the main and sub stream of an IP camera are used for in ProSight for Windows, which settings to choose in the camera, and how H.264 and H.265 differ.
h1: Main and sub stream
lede: The main stream is recorded. The sub stream is a small copy that ProSight uses for detecting movement, and for live view when you want less work for the PC.
## use | What each is used for
| Use | Stream |
| Recording, export, downloaded files | Main |
| Detecting movement, people, vehicles and animals | Sub. Main if there is no sub stream |
| Live view with **High quality** | Main |
| Live view with **Low quality** | Sub |
| Pictures of events | The stream used for detecting |
| **Save picture** in Live | The one you are watching |
| **Save picture** in Playback | The recording, so main |
Without a sub stream everything still works, but the PC has to decode the full picture of the camera all day only to see whether something moves.
## camera | What to set in the camera
| Setting | Main stream | Sub stream |
| Format | H.264 or H.265 | H.264 |
| Size | The camera's full size | About 640 × 360 or 640 × 480 |
| Pictures a second | 10 to 20 is enough for most places | 5 to 15 |
| Distance between key frames | 1 to 2 seconds | 1 to 2 seconds |
Key frames, also called I-frames, are whole pictures inside the video. A recording can only begin at one. If the camera sends one only every ten seconds, an exported clip can start noticeably earlier than you chose.
## h265 | H.264 or H.265
H.265 needs less disk space for the same picture. Its drawback is live view: a browser window cannot always show it, so ProSight converts it to H.264 while you watch. The tile then says **transcoded**. The name of the encoder in the top bar shows whether graphics hardware does it. Recordings are never converted. They stay as the camera sent them.
- For H.265 cameras with a sub stream, live view starts with **Low quality**. You can switch to **High quality** at any time.
- An H.265 recording may not play in **Playback** if Windows has no decoder for it. It can still be [downloaded](playback#files) and opened in another player.
- If live view of such a camera stutters, set its sub stream to H.264 and watch in **Low quality**.
## change | Change the streams later
The addresses are read when the camera is added. In version 0.6.0 there is no field to change them afterwards. If you changed them in the camera, [remove the camera and add it again](rename-or-remove-a-camera#new). Changes of size or format under the same address need nothing. ProSight reads them from the stream.
