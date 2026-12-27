t: Add an IP camera by RTSP URL in ProSight
d: Type an RTSP address into ProSight when the search does not find the camera: the parts of the URL, examples, brand paths and what works without ONVIF.
h1: Add a camera by RTSP URL
lede: Use this when you know the address of the video stream, or when the camera has RTSP but no ONVIF.

## steps | Step by step

1. On the pairing screen, tap **Add by RTSP URL**.
2. Type the address into **RTSP URL**.
3. Type a **Name**.
4. Enter the camera's **Username** and **Password** in their own fields, not in the address.
5. Tap **Add**. The app contacts the camera before it saves anything.

![rtsp-url.jpg] Adding a camera by its address

## parts | The parts of the address

`rtsp://192.168.1.64:554/stream1`

| Part | Example | Meaning |
| Start | `rtsp://` | Always the same |
| Address | `192.168.1.64` | The address of the camera on your network. Your router lists it. |
| Port | `:554` | 554 is the usual one and can be left out. A few brands use another, such as 8554. |
| Path | `/stream1` | Different for every brand, and it chooses between the large and the small stream |

If you opened the form from a camera in the list, the usual paths of its brand appear above the fields. Tap one to use it.

## limits | What is different without ONVIF

- **Talk** stays unavailable.
- There are no buttons for moving the camera.
- There is no switch between HD and SD.

If you need one of these, turn ONVIF on in the camera, remove it from the app and pair it from the list.
