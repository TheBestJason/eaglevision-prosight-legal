t: ProSight for Windows: user manual
d: How to install ProSight on a PC, add RTSP and ONVIF cameras, record, find events, set up security rules and people counting, and look from your phone at home.
h1: ProSight for Windows: user manual
lede: From installing to counting people, step by step. For version 0.7.1 (beta).
toc: Contents
plus: Plus
intro: The program speaks the 14 languages of this website; you choose in **Settings**. Buttons and settings are given here in bold. Parts marked {P} need Pro.
back: About ProSight for Windows

## install | Install and start
1. Download the installer from the [ProSight for Windows](../) page and open it. Windows warns about an unknown publisher, because the beta is not signed yet. That page says what to do, and when it is better to wait.
2. Follow the installer. No administrator is needed; it installs for your Windows user only.
3. ProSight opens in a window of its own, with an icon beside the clock.
- Closing the window does not stop recording. To end it, right-click the icon and choose **Quit and stop recording**.
- To record after every restart, open **Settings** and tick **Start with Windows and record in the background**. It starts once you have signed in to Windows.
- A sleeping PC records nothing. In the Windows power settings, set sleep to “Never” while plugged in. The screen may go off.

## add | Add a camera
Find out the camera’s user name and password first. Many cameras need RTSP or ONVIF switched on in the maker’s app or on the camera’s own page. The [camera guides](https://guides.dimitec.ca/) show how, brand by brand.
1. On the **Live** page choose **Add camera**, then **Scan network**.
2. Choose your camera in the list, enter its user name and password, and choose **Fetch streams**.
3. Take the largest picture with **use as main** and a small one with **use as sub**. The small one is used for detecting movement and saves the PC a lot of work.
4. Give the camera a name, choose how to record, and finish with **Add camera**.
![add] Adding a camera by its address.
Is it not in the list? Type its address beside **Camera not listed?** and choose **Connect by IP**. Without ONVIF, open **Enter RTSP URL**: with the camera’s address, **Find stream URL** tries the usual addresses for you. **Test connection** shows whether it works.

## live | Watch live
- Move the mouse over a picture for its buttons: sound, **High quality** or **Low quality**, **Save picture**, **Last 5 min** and **Full screen**.
- Zoom into the picture with + and −.
- **Layout** chooses fixed grids or one large camera with the rest beside it. **Move on** shows the next cameras by itself. {P}
- Cameras that can turn have a **Move** button: hold an arrow to turn, + and − to zoom. The camera stops when you let go. Positions you save are kept in the camera itself.

## record | Choose what is recorded
Open **Settings** beside the camera’s name.
- **Record events** keeps what moves, with the seconds before and after it. New cameras start this way.
- **Record all the time** keeps every minute and takes far more space.
- **Record on a schedule** records only at the times you set. {P}
- **Do not record** shows live view only.
With event recording, **Any movement** is the safe choice. **Only when people or vehicles are seen** saves space, but detection misses some, and what was not recorded cannot be found again.
Is there too much or too little movement? Change **Sensitivity to movement**. How many seconds are kept before and after is under **Settings**, **Movement**.

## space | Space on the disk
Under **Settings**, **Where recordings go**, you choose the folder, how much space recordings may use and how much always stays free. After about ten minutes of recording, ProSight shows how many days fit.
- When the space is full, the oldest recordings are deleted. You can choose **Stop recording** instead.
- Without a subscription recordings are kept for 3 days. With it you choose how long, and can use several disks and limits for single cameras. {P}
- If a change would delete recordings, ProSight first says how many, and waits for your answer.
- Recordings are ordinary MP4 files, by default in the folder Videos\ProSight. They are not encrypted: use BitLocker if the PC could be stolen.

## playback | Find and save a recording
1. Open **Playback** and choose the day and the camera. With the subscription up to 4 cameras play together. {P}
2. Click the timeline to go there. Scroll to zoom in. Colours show where there was movement, people, vehicles or animals.
3. Drag across the timeline to select a stretch, or use **Set start** and **Set end**.
- **Protect** keeps the selected recordings from being cleared to make room.
- **Export clip** saves exactly the selected stretch as one MP4 file. {P}
- **Download this file** saves the whole recording file, and **Save picture** a still picture.
- **Delete** removes whole files, so a little more than you selected. ProSight asks first.
![playback] Playback with the timeline.

## events | Events and problems
**Events** lists what moved, with a picture. Search by camera, kind, rule, day and time, and click an event to play it.
Under **Problems** you see for 90 days when a camera was gone, covered, turned away or blurred, when a disk was full, and when ProSight was not running. You are also notified when a problem begins.
Notices for movement are switched on under **Settings**, **Movement**. {P}

## detect | People, vehicles and animals
Your PC looks for them when something moves. In the camera’s settings you choose what to look for and **How sure it has to be**: a higher number means fewer mistakes, but also more that is missed.
- Under **Settings**, **People, vehicles and animals**, you set how much of the processor it may use. Recording always comes first.
- **More accurate** misses less that is small or far away, and takes about four times the work. ProSight first measures what your PC can do. {P}
- **Use the graphics chip** relieves the processor. It does not make more cameras possible. {P}
- **Also note what the camera notices itself** adds the camera’s own alerts, if it offers them over ONVIF.
Detection makes mistakes, above all at night, in rain and in crowds.

## rules | Security rules {P}
Rules are drawn on the picture, in the camera’s settings under **Security rules**.
1. Choose a kind beside **Draw:**.
2. Click the corners of the area on the ground, or the two ends of a line, then **Done**.
3. Give it a name and choose whom it is for and when it applies. Finish with **Save**.
- **Zone**: somebody enters, leaves or is inside.
- **Line**: somebody crosses it, in one direction or both.
- **Staying too long**: somebody stays in the area longer than the seconds you set.
- **No parking zone**: a vehicle stands there longer than the minutes you set.
- **Too many people**: more people at once than you allow.
![rules] Two zones on a street, one of them with days and times.
What counts is where the feet or wheels are, so draw areas on the ground. Rules report what a camera saw. They are not an alarm system, and they do not know what is allowed.

## count | Count people {P}
1. In the camera’s settings, under **Security rules**, choose **Counting line** and draw it right across the doorway.
2. Check which side is “in”. **Swap in and out** turns it round.
3. Give lines at several doors the same place name, and they are added together.
4. The numbers are on the **Counting** page, by day, week and month. **Save as CSV** exports them.
![counting] The counting page. The numbers are made up.
- Mount the camera high up beside or over the door, looking down at an angle, with room to see people on both sides of the line.
- The number inside is an estimate and drifts during the day. **Correct** sets it right, and it starts again at 0 at the time you choose.
- Hours that were not watched all the time are marked. Only numbers are stored, no pictures.

## network | Look from your phone at home {P}
1. Under **Settings**, **Viewing on the home network**, choose **Add an admin, to begin with**. Then add everybody who may look, each with a name and password. **Look only** cannot change anything.
2. Tick **Let other devices at home look**. If Windows asks about the firewall, allow Node.js and mediamtx on private networks only.
3. Type the address shown there into the browser of the phone. It begins with https:// and ends in :47827.
4. The browser warns you the first time, because the certificate was made on your PC. Compare the fingerprint with the one in ProSight, and go on only if they are the same.
![phone] Live view in the browser of a phone.
This works in your home network only. Do not open a port in your router for it.

## copy | A second copy {P}
Under **Settings**, **Second copy**, recordings with events and protected ones are copied to another disk or a network folder, in case the PC is stolen or its disk fails. Choose the folder, how much space it may use and what is copied.
If the network folder needs a password, open it once in Windows Explorer and let Windows remember it. The copies are not encrypted, and they stay when you delete the original.

## account | Account and subscription
You need no account to watch and record. If you subscribed in ProSight for Android before 28 December 2026, that subscription works on the PC too: open **Account** and sign in with the same account. An Android subscription bought from that day on covers the phone only. You can also buy Pro in the program, under **Account**: by the year, for your PC and your Android phone, or paid once, for your PC only. You see the price in your currency, with any tax, before you pay. If you sign in with Google on the phone, choose **Sign in with Google**.
- The PC has to reach the internet at least every 14 days to confirm the subscription.
- When it ends, everything recorded stays and can be played and downloaded.

## update | Update, move, uninstall
- There are no automatic updates. Install the new version over the old one: ProSight finishes its recordings first, and cameras, settings and recordings stay.
- Remove it in Windows under Settings, Apps. Recordings and settings stay on the disk; delete them yourself if you no longer want them. The settings are in %LOCALAPPDATA%\EagleVision ProSight.

## help | When something does not work
### The scan does not find my camera
Switch ONVIF on in the camera, and check that PC and camera are in the same network. Guest networks keep devices apart. Otherwise use **Connect by IP** or **Enter RTSP URL**.
### The camera refuses the password
It is the camera’s own user name and password, often not those of the maker’s app. Some cameras lock for a while after several wrong tries: wait a few minutes.
### The live picture stutters or stays black
Choose **Low quality** for that camera. If the camera sends H.265, set its small stream to H.264.
### There are too many events
Lower **Sensitivity to movement**, look for people and vehicles only, or draw a zone.
### People are not recognised
Check that **Look for them when something moves** is ticked. If **Settings** says that the Visual C++ runtime is missing, install it from the Microsoft address given there and start ProSight again.
### Recordings are missing
Look under **Events**, **Problems**. Often the PC was asleep or the camera was not reachable.
### The phone cannot open the page
Phone and PC have to be in the same network, and the firewall has to allow Node.js on private networks.
### The subscription is not recognised
Sign in on the PC with the same account as on the phone, then choose **Check again** under **Account**. An Android subscription bought on or after 28 December 2026 covers the phone only.
### It still does not work
Write to [support@dimitec.ca](mailto:support@dimitec.ca) with the camera’s model and what you see. The log is %LOCALAPPDATA%\EagleVision ProSight\prosight.log. It can contain names and addresses of your cameras, so look through it before you send it.
