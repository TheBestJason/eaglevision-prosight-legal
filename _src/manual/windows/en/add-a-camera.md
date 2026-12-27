t: Add an ONVIF camera by network scan: ProSight for Windows
d: Add an ONVIF camera to a PC recorder: scan the network, enter the camera's password, fetch its streams, choose main and sub stream, and start recording it.
h1: Add a camera
lede: ProSight scans your network for ONVIF cameras and reads their video addresses. You need the camera's user name and password.
## scan | Scan the network
1. On the **Live** page choose **Add camera**. The window opens at **Discover on network**.
2. Choose **Scan network**. The button shows **Scanning…** for about ten seconds. ProSight asks three times, because cameras do not always answer the first time.
3. Click your camera in the list.
![add-camera.png] The Add camera window before the scan.
Each line shows the model if the camera names it, its address, and the maker if known. A camera that does not say what it is appears as **ONVIF device**. **already added** marks addresses that you have. Not every device in the list has to be a camera. Recorders and doorbells answer too.
## sign-in | Sign in to the camera
1. Enter **Username** and **Password** of the camera.
2. Leave **ONVIF port** as the scan found it.
3. Choose **Fetch streams**.
![add-camera-scan.png] A camera chosen from the list, with its user name and password.
## streams | Choose the streams
ProSight lists the video streams with their size and format. It takes the one with the most pixels as main stream and the smallest as sub stream. To change that, choose **use as main** or **use as sub** beside a line. The addresses appear in the two fields below, where you can also edit them.
![add-camera-streams.png] Two streams were found. The large one is the main stream, the small one the sub stream.
## record | Choose how to record
| Choice | What is kept |
| **Record events** | What moves, with the seconds before and after it. This is the default |
| **Record all the time** | Every minute, until space or age clears it. Takes far more space |
| **Do not record** | Nothing. Live view only |
![add-camera-record.png] How the new camera records. All of it can be changed later.
Once your cameras have recorded for ten minutes, an estimate of how many days fit on the disk is shown beside each choice. A schedule can be set afterwards in the [camera's settings](recording-schedule). {P}
## finish | Test and add
1. Give the camera a **Name**, for example Front door. It is used in folders, events and notices.
2. Choose **Test connection**. "Connected" with format and size means that the password and address are right.
3. Choose **Add camera**.
![test-connection.png] A successful test. This camera sends H.265, which is converted for live view.
## defaults | What a new camera starts with
| Setting | Default |
| Record | **Record events**, with any movement as an event |
| Sound | Recorded, if the camera sends any |
| **Mark movement on the timeline** | On |
| **Sensitivity to movement** | 50 of 100 |
| People, vehicles and animals | Looked for: people and vehicles, 50% sure |
| **Tell me when this camera is covered, turned away or badly out of focus** | On |
| Limits of its own | None |
## limits | How many
4 cameras without the subscription, 32 with it. {P} When you reach the limit, ProSight says so and adds nothing.
## not-found | The camera is not in the list
If the scan finds nothing, it says "No ONVIF devices answered". ONVIF may be off, or the router may not pass on such searches, above all between Wi-Fi and cable or in a guest network. Go on with [Add a camera by its address](add-a-camera-by-address).
![scan-nothing.png] The scan found no camera. Connect by its address instead.
