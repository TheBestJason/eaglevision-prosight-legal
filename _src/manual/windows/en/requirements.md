t: PC and camera requirements: ProSight for Windows
d: What a PC and your cameras need to record with ProSight for Windows: Windows 10 or 11, RTSP or ONVIF cameras, disk space, network, and what is not needed.
h1: What you need
lede: A 64-bit Windows PC that stays on, cameras with RTSP or ONVIF, and a disk with room. Nothing else has to be bought or rented.
## pc | The PC
| Item | What ProSight needs |
| Windows | Windows 10 or 11, 64-bit |
| Rights | An ordinary Windows user. No administrator is needed to install |
| Running time | The PC has to be on and awake. A PC that sleeps or is switched off records nothing |
| Disk | At least 10 GB always stay free by default. What is used beyond that you [set yourself](storage-space) |
| Network | The same home or office network as the cameras. A cable is steadier than Wi-Fi |
| Internet | Not needed for watching and recording. Needed for signing in, and at least every 14 days for the [subscription](subscription) |
How many cameras a PC manages depends on the PC and on the cameras. Recording itself is light, because the video is stored as the camera sends it. Work comes from three things: looking for people and vehicles, showing H.265 cameras live, and showing many large pictures at the same time. When the PC is too busy, ProSight skips pictures in detection first. Recording comes first.
## cameras | The cameras
- A camera has to offer its video over **RTSP**. This is a common standard for network cameras. Cameras that only work through the maker's own cloud do not have it.
- **ONVIF** helps ProSight to find the camera and its streams, to turn it, and to hear what it notices itself. It is not required.
- Video in H.264 or H.265 is supported. See [main and sub stream](main-and-sub-stream) for what is easier on the PC.
- Many cameras have RTSP or ONVIF switched off when you unpack them. [Prepare a camera](prepare-a-camera) says what to look for.
- Battery cameras usually sleep between events and offer no RTSP. They cannot be recorded this way.
## how-many | How many cameras
Without an account you can record up to 4 cameras. With the subscription up to 32. {P}
## space | How much disk space
This depends on the camera's bit rate and on the way you record. A camera that sends 2 megabits a second and records all the time fills about 21 GB a day; at 4 megabits it is about 43 GB. Recording only around movement takes far less, depending on how much happens. After ten minutes of recording, ProSight measures your own cameras and shows [how many days fit](storage-space#estimate).
## not | What ProSight does not do
- It does not show cameras from outside your home network.
- It does not talk through a camera's loudspeaker.
- It does not recognise faces or number plates.
- It is not an alarm system and calls nobody.
