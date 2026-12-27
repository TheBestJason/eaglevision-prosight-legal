t: Add a camera by IP or RTSP URL: ProSight for Windows
d: Add an RTSP camera to a PC by IP address or RTSP URL: connect by IP, let ProSight find the stream URL, test the connection, and read every error message.
h1: Add a camera by its address
lede: Three ways for cameras the scan does not find: connect by IP over ONVIF, let ProSight try the usual RTSP addresses, or type the RTSP address yourself.
## find-ip | Find the camera's address
Look into the list of connected devices in your router, or into the device information in the maker's app. It looks like `192.168.1.57`.
## ip | Connect by IP over ONVIF
1. In **Add camera**, tab **Discover on network**, find the line **Camera not listed?**
2. Type the address. The port is 80 unless the camera's settings show another. 8000, 8080 and 2020 are common.
3. Choose **Connect by IP**, enter user name and password, and go on with **Fetch streams** as in [Add a camera](add-a-camera#sign-in).
## find-url | Let ProSight find the RTSP address
1. Open the tab **Enter RTSP URL**.
2. Enter a name, and the camera's user name and password.
3. Type the camera's address beside **Don't know the URL?** and choose **Find stream URL**.
![add-by-address.png] The tab for adding a camera without ONVIF.
ProSight tries up to 24 usual addresses on port 554, those of the likely maker first. This takes up to about 45 seconds. If one works, the fields for main and sub stream are filled in.
![find-stream.png] The address was found, with the setup steps that belong to this kind of camera.
A panel above the tabs may show what the camera probably is: **confident**, **likely** or **tentative**. **Why we think so** lists the reasons, and **setup steps** says how to switch on RTSP or ONVIF for this maker. Treat it as a hint. It can be wrong.
| Message | What it means |
| Found … style stream | It worked. The size and the sub stream are given |
| Every path rejected the credentials | The camera answers, but user name or password is wrong |
| … stopped responding after … probes | The camera limits the number of tries. Wait a minute and try again |
| No known RTSP path worked | RTSP may be off, or the address is unusual. Look in the camera's manual |
## url | Type the RTSP address yourself
Type it into **Main stream RTSP URL**. It begins with `rtsp://` and looks like `rtsp://192.168.1.50:554/Streaming/Channels/101`. The part after the port differs from maker to maker. The [camera guides](https://guides.dimitec.ca/) list it for many brands. Addresses that begin with `rtsps://` are accepted too.
**Sub stream RTSP URL** is optional. Fill it in if the camera has one: it is used for detecting movement and makes the work of the PC much smaller.
You can type user name and password into the two fields, or into the address as `rtsp://user:password@192.168.1.50/…`. In the second case ProSight takes them out of the address and stores them apart.
## test | Test the connection
**Test connection** opens the main stream and waits up to 12 seconds.
![password-refused.png] The camera answers, but does not accept the password.
| Message | What to do |
| Connected | Everything is right. Choose **Add camera** |
| Camera rejected the credentials (401 Unauthorized) | Check user name and password. Wait some minutes if you tried several times |
| Camera refused access for this user (403 Forbidden) | The user exists but may not watch. Give it the right in the camera, or use another user |
| Camera did not respond in time | Wrong address, camera off, or too many programs connected to it |
| Could not reach the camera at that address | Check the address, and that PC and camera are in the same network |
| The RTSP path was not found on this camera (404) | Host and password may be right, but the part after the port is wrong |
| No video stream found | The address works but carries no picture |
| The address of a camera begins with rtsp:// | Something else was typed, such as a web address |
**Add camera** can be used without a successful test. ProSight then keeps trying to connect. This is useful when the camera is switched off at the moment.
## recorder | Cameras behind another recorder
Many recorders offer each of their cameras as an RTSP address with a channel number. Add each channel as a camera of its own, with the address and the password of the recorder.
