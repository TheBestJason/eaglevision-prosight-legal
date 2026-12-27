t: Which password does my IP camera need? ProSight manual
d: The login for a camera is not your ProSight account. Where to find a camera's username and password, brands with special rules, and what lockout means.
h1: Camera passwords
lede: Three different logins are easily mixed up: the one for ProSight, the one for the camera maker's app, and the one of the camera itself.

## which | Which one is needed

Pairing needs the login of the camera itself. It is often the user `admin` with the password you chose when you set the camera up. On some cameras you must create an extra user for ONVIF or RTSP in the camera's settings.

## brands | Brands with their own rules

| Brand | What the app tells you |
| Hikvision | Newer cameras must be activated with your own password first. |
| Dahua, Amcrest | You set the password at the first start. |
| Reolink | Older models have the user admin and no password; newer ones make you set one. |
| Tapo | Create a separate camera account in the Tapo app. The login of your Tapo account does not work. |
| EZVIZ | Turn RTSP on in the EZVIZ app. The password is the six-character code on the label. |
| Imou | The password is the safety code printed on the camera. |
| Ubiquiti UniFi | The address of the stream comes from the Protect console. |
| eufy | Turn on RTSP in the eufy Security app, which then creates the address and login. |

The [camera guides](https://guides.dimitec.ca/) describe each brand step by step.

## lockout | Locked out after wrong passwords

After about five wrong tries most cameras refuse every login for a while, even the right one. Wait half an hour or restart the camera, then enter the right password once.

## changed | You changed the password in the camera

The picture stops and the app says the username or password is wrong. Open **Devices**, tap **Edit** next to the camera, enter the new password and tap **Save**.
