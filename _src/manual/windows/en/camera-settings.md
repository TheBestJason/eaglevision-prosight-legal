t: All camera settings explained: ProSight for Windows
d: Every option in a camera's settings in ProSight for Windows: recording mode, events, sound, sensitivity, detection, rules, space, days, and the ONVIF port.
h1: The settings of a camera
lede: One window per camera. What you set here is for this camera only. Settings for all cameras are on the Settings page.
## open | Open the window
Choose **Settings** below a camera on the **Live** page, or beside its name in the list at the top of the **Settings** page. Changes apply when you choose **Save**. **Close** leaves everything as it was.
![camera-settings.png] The upper part of a camera's settings.
![settings-cameras.png] The list of cameras on the Settings page, with what each is doing.
## all | Every setting in this window
| Setting | What it does | Default | Range |
| **Name** | Shown on the tile, in events and notices, and in the names of new folders | As given when adding | Text |
| **Record** | [When it records](recording-modes) | **Record events** | Events, all the time, [schedule](recording-schedule) {P}, not at all |
| **What counts as an event** | [What is kept in event mode](recording-modes#what-counts) | **Any movement** | Any movement, or only people and vehicles |
| **Record sound** | Keeps the camera's sound in the recording | On | On, off |
| **Mark movement on the timeline** | Looks for movement and writes it down as events | On | On, off |
| **Tell me when this camera is covered, turned away or badly out of focus** | [Watches the view](covered-or-moved-camera) | On | On, off |
| **Also note what the camera notices itself** | [Events from the camera](camera-events). Shown only if the camera offers them | Off | On, off |
| **Sensitivity to movement** | [How little is enough](movement#sensitivity) | 50 | 1 to 100 |
| **Look for them when something moves** | [Detection](detection) of people, vehicles and animals | On, for people and vehicles | At least one kind |
| **How sure it has to be** | [What detection has to reach](detection#sure) | 50% | 20 to 95%, in steps of 5 |
| **Security rules** {P} | [Zones, lines and alerts](security-rules) on the picture | None | Up to 16 |
| **Record to** {P} | [Which folder](several-disks). Shown only when there are several | The first folder | Your folders |
| **At most** {P} | [Space for this camera](keep-recordings#one-camera) | **The limit of the folder** | A number of GB |
| **Keep for** {P} | [Days for this camera](keep-recordings#one-camera) | **As for all cameras** | 1 to 3650 days |
| **ONVIF port** | See [below](#connection) | As found | 1 to 65535 |
![camera-switches.png] Sound, movement, the watched view, sensitivity and detection, in the middle of the window.
## connection | Connection
Open **Connection** at the end of the window.
![camera-connection.png] The ONVIF port, and what the camera says it can do.
- **ONVIF port** is needed for turning the camera and for the events it reports itself. The scan fills it in. If you added the camera by its RTSP address, enter it yourself. Often it is 80, 8000 or 2020. Leave it empty if the camera has no ONVIF.
- **Ask the camera again** asks what the camera can do, for example after an update of the camera or after you switched on ONVIF.
| Answer | Meaning |
| It can turn and zoom: use Move in Live view | [Turning](turn-a-camera) works |
| The camera does not say that it can turn | It is a fixed camera, or its ONVIF user may not turn it |
| Nothing is known yet | The camera has not answered so far. Check port, user name and password |
## not-here | What cannot be changed here
In version 0.5.0 the RTSP addresses, the user name and the password cannot be changed after adding. If they change in the camera, [remove the camera and add it again](rename-or-remove-a-camera#new). Its earlier recordings stay.
