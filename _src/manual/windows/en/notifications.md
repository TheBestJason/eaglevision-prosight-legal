t: Motion alerts and notices on Windows: ProSight for Windows
d: Which notifications ProSight for Windows shows: movement, people, vehicles, alerts of rules, camera problems. How to switch them on and make them visible.
h1: Notifications
lede: ProSight shows notices in Windows, in the corner of the screen, also while its window is closed.
## problems | When something goes wrong
You are always told when a camera stops recording, a disk is missing or full, and about the other entries under [Problems](problems). There is nothing to switch on.
## movement | When something moves {P}
1. On the **Settings** page, go to **Movement**.
2. Tick **Notify me when a camera sees movement**, and choose **Save**.
![settings-notices.png] Notices for movement, limited to what detection finds.
| Setting | What it does | Default |
| **Notify me when a camera sees movement** | Notices for events, and alerts of [security rules](security-rules) | Off |
| **Only for what detection finds** | On cameras with detection, waits until a person, vehicle or animal is recognised. Plain movement is then not reported | On |
For each camera there is at most one notice a minute. Alerts of a rule have a minute of their own, so somebody who walks past does not use up their turn.
> Alerts such as "staying too long" are written into **Events** in any case. You only get a **notice** about them if notices for movement are switched on.
## text | What they say
| Notice | When |
| Person seen. | Detection recognised a person |
| Vehicle crossed "Road". | A [line](line) caught something |
| Person entered "Lawn". | A [zone](zone) caught something |
| Person staying in "Doorstep": 60 seconds so far. | [Staying too long](staying-too-long) |
| Vehicle parked too long in "Turning space": 5 minutes so far. | [No parking zone](no-parking-zone) |
| 6 together in "Lawn". | [Too many people](too-many-people) |
| Movement seen. There was no time to look at all of it. | The PC was busy, so ProSight tells you to be safe |
| About 41 inside now, more than 40. | The limit on the [Counting page](counting-page#settings) |
Click a notice to open ProSight.
## missing | You see no notices
- In Windows, open Settings, System, Notifications. Notifications have to be on, and allowed for EagleVision ProSight.
- Do not disturb and Focus hold them back.
- Look whether the event is under **Events**. If not, nothing was noticed. See [Movement](movement).
## devices | On a phone
ProSight for Windows sends no messages to a phone, no e-mails and no text messages. On another device you see notices inside the page, while it is open.
