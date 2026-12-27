t: What you need to use ProSight with your IP cameras
d: Check your phone, camera and Wi-Fi before you start with ProSight: Android version, RTSP or ONVIF, same network, and which functions depend on the camera.
h1: What you need
lede: An Android phone or tablet, an IP camera that speaks RTSP or ONVIF, and one Wi-Fi network for both.

## phone | The phone or tablet

| Item | What is needed |
| Android version | Android 8.0 or newer. **Watch every camera** needs Android 10 or newer. |
| Screen | Any phone or tablet. On a phone, sign-in is upright and everything after it is on its side. On a tablet you can hold it either way. |
| Internet | Needed to create your account and sign in. The camera picture itself comes over your own Wi-Fi. |
| Microphone | Only for talking through a camera. |
| Fingerprint reader | Only for fingerprint sign-in. |

An older device that still runs Android 8 can become the permanent screen. See [Use an old phone or tablet as the screen](old-phone-as-screen).

## camera | The camera

The camera must offer an RTSP video stream. Most cameras that carry the ONVIF name do. ONVIF lets the app find the camera, sign in to it and learn what it can do; RTSP carries picture and sound.

| Function | What the camera needs |
| Live picture | RTSP |
| Automatic search | ONVIF switched on, or an RTSP port that answers |
| Sound | A microphone, switched on in the camera |
| Talk | A speaker that accepts sound over ONVIF or RTSP |
| Moving the camera | A motor, and ONVIF control for it |
| HD and SD | A second, smaller stream |

Cameras that work only through their maker's cloud, and battery cameras that sleep between events, usually have no RTSP stream and cannot be used. The [camera guides](https://guides.dimitec.ca/) tell you brand by brand what to switch on.

## network | The network

Phone and camera must be on the same local network. A camera on a cable and a phone on Wi-Fi are fine when both hang on the same router. These things get in the way:

- a guest network, which keeps devices apart
- a router setting called client isolation, AP isolation or wireless isolation
- a VPN on the phone
- a second router behind the first one, which makes two separate networks

The app does not show your cameras when you are away from home.
