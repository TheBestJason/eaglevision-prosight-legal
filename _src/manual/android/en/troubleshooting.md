t: ProSight troubleshooting: camera not found, no picture
d: Fix the common problems in ProSight: camera not found, pairing fails, wrong password, picture stops or stutters, no sound, no alerts, app closes at night.
h1: Troubleshooting
lede: Look for what you see. The most frequent cause comes first.

## not-found | The camera is not found

1. Is the camera on, and does it show a picture in its maker's app?
2. Is ONVIF or RTSP turned on in the camera? Many are delivered with it off. See the [camera guides](https://guides.dimitec.ca/).
3. Are both on the same network? No guest Wi-Fi, no VPN, no mobile data.
4. Does the router separate devices? Turn client isolation or AP isolation off.
5. Then tap **Search again**. If it is still missing, [add it by RTSP URL](add-by-rtsp-url).

## pairing-fails | Pairing fails

| Message or sign | What to do |
| Wrong username or password | Use the login of the camera, not of an app or of ProSight. See [Camera passwords](camera-passwords). |
| It was right yesterday, now it is refused | The camera may be locked after wrong tries. Wait half an hour or restart it. |
| Camera has no video profile | Create or reset the video profile in the camera's settings, or add it by RTSP address |
| Login works, but the stream does not | Create an RTSP or ONVIF user in the camera if it has separate ones; check the RTSP port |

## no-picture | Paired, but no picture

1. Tap the message to try again.
2. Switch between **HD** and **SD**.
3. Close other apps and devices that show the same camera.
4. Open **Edit** for the camera and try another path from the list.
5. Set the camera to H.264 if it sends H.265 or a "smart" format.

## stops | The picture stops or stutters

- Move the camera or the router, or use a cable for the camera. Weak Wi-Fi at the camera is the usual cause.
- Switch to **SD**.
- Choose **Smooth** under [Video smoothness](image#smoothness).
- Show fewer cameras at once.
- Lower the resolution or the bit rate in the camera.

## no-sound | There is no sound

1. Turn up the media volume of the phone.
2. With several cameras on the screen, tap the one you want to hear.
3. Turn the microphone on in the camera, and sound in its stream settings.
4. Try G.711 or AAC as the sound format in the camera.

## no-alerts | No alerts come

1. Are the detections turned on in **Settings**?
2. Are notifications for ProSight allowed in Android's settings, and is Do Not Disturb off?
3. Is the camera you mean selected, or **Watch every camera** on?
4. Is the **Monitoring** notification there? If not, open the app again and see [Alerts while the app is in the background](background).
5. Raise the sensitivity by one level and walk through the picture.

## too-many | Too many alerts

Go through [Fewer false alarms](motion-alerts#false). For sound, see [Find the right values](sound-detection#tune).

## talk | Talk is not available

The camera needs a speaker and must accept sound over ONVIF or RTSP. Pair it over ONVIF, not by RTSP address. Some cameras have a speaker that only their maker's app can use.

## hot | The phone gets hot or the battery runs down

Use **SD**, show fewer cameras, turn off **Watch every camera** and lower the brightness. Put the phone on its charger and leave room for air.

## contact | Ask us

Write to [support@dimitec.ca](mailto:support@dimitec.ca) with the version of the app, the model of the phone, the brand and model of the camera, and what you see on the screen. Please do not send us passwords.
