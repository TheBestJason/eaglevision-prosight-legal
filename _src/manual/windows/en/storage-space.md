t: Set disk space for camera recordings: ProSight for Windows
d: Choose the recording folder and the disk space ProSight for Windows may use: the limit, the free reserve, the bar, full disks and how many days will fit.
h1: Space on the disk
lede: You decide which folder recordings go to and how many gigabytes they may take. ProSight stays inside that limit by clearing the oldest files.
All of this is on the **Settings** page under **Where recordings go**. Nothing changes until you choose **Save** at the end of that block.
![settings-page.png] The Settings page begins with the cameras and the place for recordings.
## folder | The folder
![storage-folder.png] The folder, the bar that shows the disk, and the space for recordings.
| Setting | What it does | Default | Range |
| **Folder** | Where recordings go. Type a full path or use **Choose…** | `Videos\ProSight` of your Windows user | A folder you may write to |
| **Space for recordings** | The most that recordings may take on this disk | Half of what is free beyond the reserve | From 1 GB to what the disk has room for |
| **Always leave free on the disk** | A reserve for Windows and other programs | 10 GB | From 1 GB |
Folders can only be chosen on the PC that ProSight runs on, not from another device. If you change the folder, new recordings go to the new one. Those already made stay where they are and stay in **Playback**.
## bar | The bar
| Part | Meaning |
| other files | Everything on the disk that is not from ProSight |
| recordings | What your recordings take now |
| still allowed | What they may still take before the oldest are cleared |
| left free | What stays free even then |
## estimate | How many days fit
After about ten minutes of recording, **Holds about … days** appears. It is measured from what your cameras really sent, so it changes with the weather, the time of year and the settings. **This disk has room for up to …** tells you the highest limit that makes sense. If yours is higher, ProSight warns that the disk will fill up first.
## full | When the space is full
![when-full.png] What happens when the limit is reached.
| Choice | What happens |
| **Delete the oldest recordings** | The oldest files are cleared and recording goes on. Default |
| **Stop recording** | Nothing is deleted. Recording stops, and you get a notice. It goes on once there is room again |
[Protected recordings](protect-and-delete) and [exported clips](export-a-clip) are never cleared to make room. If only such files are left, recording pauses until you free some space.
## save | When saving would delete recordings
If the new limits are smaller than what is there, ProSight does not simply save. It shows what would go.
![deletes-recordings.png] Before anything is deleted you see which cameras and which days it concerns.
- **Keep them and change nothing** leaves settings and recordings as they were.
- **Delete and save** deletes these files now. This cannot be undone.
## messages | Messages
| Message | What to do |
| Give the full path of the recording folder. | Begin with the drive, such as `D:\Recordings` |
| ProSight cannot write to … | Choose a folder that your Windows user may write to |
| The disk with … has room for … GB of recordings at most. | Lower the limit, or use another disk |
| Recordings cannot go to the folder of the second copy. | Use a different folder |
| Folders can only be chosen on the PC that ProSight runs on. | Change it there |
## which-disk | Which disk is suitable?
- An internal disk, or a USB disk that is always connected. If it is unplugged, recording to it stops, and you get a notice.
- A disk made for recording around the clock lasts longer than an ordinary one.
- Folders that are synchronised with a cloud are a poor choice. They would upload everything.
- The recordings are not encrypted. If the PC could be stolen, switch on BitLocker or device encryption in Windows.
