t: Switch on RTSP and ONVIF on a camera: ProSight for Windows
d: Before adding an IP camera to ProSight for Windows: switch on RTSP and ONVIF, find its user name and password, give it a fixed address, set the sub stream.
h1: Prepare a camera
lede: Most trouble with adding cameras is solved in the camera, not in the recorder. Check these five points first.
## on | Is RTSP or ONVIF switched on?
Many makers leave both off. The switch is in the maker's app or on the camera's own page, which you open by typing the camera's address into a browser. Look for words such as Network, Advanced, Integration, Local access or NVR. Some cameras need a restart afterwards.
The [camera guides](https://guides.dimitec.ca/) show the steps brand by brand. In the program, **Model lookup ↗** in the **Add camera** window opens a public list of camera models.
## password | Which user name and password?
It is the user of the **camera**, not your account in the maker's app. There are three usual cases:
- The camera asked you to set a password when you first opened it. The user is often called admin.
- The maker's app has its own page for an RTSP or ONVIF password.
- ONVIF has a user list of its own inside the camera. Add a user there with the right to view, or with operator rights if you want to turn the camera.
> Some cameras lock for several minutes after a few wrong passwords, even for the right one. If you are not sure, wait before the next try.
## address | Give it a fixed address
Routers may hand out new addresses after a restart. In the router, reserve an address for each camera. This is usually called DHCP reservation. If a camera that was found by the network scan does move, ProSight searches for it by its ONVIF identity after three failed checks and carries on when it finds it. Cameras you added by address only cannot be found again this way.
## streams | Two streams
Nearly every camera sends a large and a small picture at the same time. Switch both on. For the small one choose H.264 and about 640 × 360. [Main and sub stream](main-and-sub-stream) says why.
## clock | The camera's clock
ProSight uses the clock of the PC for its timeline, not the one of the camera. The time printed into the picture comes from the camera. Set it right, or switch the print off, so that the two do not disagree.
