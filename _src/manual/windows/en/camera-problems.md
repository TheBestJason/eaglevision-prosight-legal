t: Camera not found, offline, no picture: ProSight for Windows
d: Fix camera problems in ProSight for Windows: the scan finds nothing, the password is refused, no picture, stutter with H.265, wrong colours, PTZ, no sound.
h1: Camera problems
lede: Look for what you see. Under each heading, begin with the first point.
## scan | The scan does not find my camera
- Switch ONVIF on in the camera, and restart it. [Prepare a camera](prepare-a-camera)
- PC and camera have to be in the same network. Guest networks keep devices apart. Some routers do not pass searches between Wi-Fi and cable.
- A VPN on the PC can hide the home network. Pause it and scan again.
- Try again. Cameras do not always answer the first time.
- Use **Connect by IP** or **Enter RTSP URL**. [Add a camera by its address](add-a-camera-by-address)
## password | The camera refuses the password
You see "Camera rejected the credentials (401 Unauthorized)" or "The camera rejected the user name or password".
- It is the camera's own user name and password, often not those of the maker's app.
- Some cameras lock after several wrong tries. Wait ten minutes, and then try once.
- ONVIF may have a user of its own in the camera.
- After a change of the password in the camera, [remove the camera and add it again](rename-or-remove-a-camera#new).
## offline | The camera is offline
You see a red dot, "The camera is not answering" or "Reconnecting…".
- Does it have power? Can the maker's app reach it?
- Has its address changed? ProSight searches for cameras it knows by ONVIF. Others you have to add again. Reserve a fixed address in the router.
- Is the Wi-Fi weak there? Try a cable, or move the access point.
- Many cameras allow only a few connections at once. Close other programs and recorders that use it.
- Unplug the camera for ten seconds.
How often it happens, you see under [Problems](problems).
## no-picture | It answers, but there is no picture
- Look in the camera whether the stream is switched on and set to H.264 or H.265. Other formats, such as MJPEG, are not suitable for recording here.
- "The camera does not offer that stream" or "The RTSP path was not found": the address has changed, for example after an update of the camera. Add it again.
- Restart the camera.
## stutter | The picture stutters or stays black
- Choose **Low quality** on the picture.
- If the camera sends H.265, set its small stream to H.264. [Main and sub stream](main-and-sub-stream#h265)
- Show fewer cameras at a time.
- Look at the top bar. If the encoder is amber, the processor converts H.265, which is a lot of work with several cameras.
- If only a camera on Wi-Fi stutters, the network is the reason. Lower its bit rate.
## late | The picture is late
Up to about two seconds is normal. If the top bar says **streaming (simple)**, hold the mouse over it to read the reason. Everything works, only later. If Windows or a virus scanner blocks mediamtx, do not switch the protection off. Live view goes on the simple way.
## first-late | It takes long until the first picture appears
The camera sends whole pictures rarely. Set its distance between key frames to one or two seconds.
## sound | No sound
- Switch the microphone on in the camera, then add the camera again.
- Choose **Sound off** on the picture, so that it says **Sound on**.
- For recordings, **Record sound** has to be ticked, also at the time of the recording.
- Some cameras send their sound to one device only: the one that asked last. If the phone app is listening, ProSight goes on recording the picture without sound. It asks for the sound again after 2 minutes, then less and less often.
## ptz | The camera does not turn
- Is **Move** missing? Set the ONVIF port and choose **Ask the camera again**. [Connection](camera-settings#connection)
- The camera's ONVIF user needs the right to turn it.
- If you get a message, see [Turn a camera](turn-a-camera#messages).
## time | The time in the picture is wrong
That is the clock of the camera. Set it there, best by a time server. The timeline of ProSight uses the clock of the PC.
