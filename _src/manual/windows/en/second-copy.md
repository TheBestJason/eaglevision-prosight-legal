t: Back up camera recordings to a NAS: ProSight for Windows
d: Copy event recordings to a second disk or a network folder with ProSight for Windows: what is copied, the space it takes, network passwords and messages.
h1: Second copy
lede: Important recordings are copied to another disk or to a folder on another device at home, in case the PC is stolen or its disk fails.
{P} The function in this chapter needs the ProSight subscription.
## on | Switch it on
1. On the **Settings** page, go to **Second copy** and tick **Make a second copy**.
2. Choose the folder. It has to be on another disk, or a network folder like `\\server\share`.
3. Set how much space it may use, and what is copied.
4. Choose **Save**.
![second-copy.png] The settings of the second copy.
| Setting | What it does | Default | Range |
| **Folder** | Where copies go. ProSight makes a folder `ProSight copies` in it | None | Another disk or a network folder |
| **At most** | The space copies may take. After that the oldest make room | 100 GB | From 1 GB |
| **What is copied** | See below | **People, vehicles and animals, and what a rule caught** | Two choices |
This can only be set on the PC itself, not from another device.
## what | What is copied
| Choice | Copied |
| **People, vehicles and animals, and what a rule caught** | Recordings in which detection found something, or a rule did. Also movement there was no time to look at |
| **Any movement** | Every recording with an event in it |
[Protected recordings](protect-and-delete#protect) are always copied, however old they are. Everything else is copied from the moment you switch it on. Whole files are copied, the newest first. A recording without any event is not copied.
## network | A network folder
Open the folder once in Explorer. If Windows asks for a name and password, let Windows remember them. ProSight does not ask for them and does not keep them.
## state | Is everything copied?
![second-copy-state.png] Everything is copied.
![second-copy-missing.png] The folder cannot be reached. Recordings wait and are copied later.
If something is wrong, ProSight tries again every 5 minutes, and recording goes on. The problem "The second copy is not up to date" appears under [Problems](problems).
| Message | What to do |
| The folder for the second copy is not there | Connect the disk, or switch the other device on |
| Windows does not allow writing to the folder | Check the rights, or open the folder once in Explorer and sign in |
| There is no room left for the second copy, and what is there is protected | Raise **At most**, or stop protecting old recordings |
| A file does not fit in the space the second copy may use | Raise **At most**, or choose shorter [files](keep-recordings#length) |
| The second copy cannot be in the folder that recordings go to | Choose another folder |
| This folder is on the same disk as recordings | It does not help if that disk fails. Choose another disk |
At least 1 GB always stays free on the disk of the copies.
## delete | Deleting
- Deleting a recording in ProSight does **not** delete its copy. To remove it everywhere, also delete the file in `ProSight copies`.
- Copies of protected recordings stay when others are cleared.
- Copies are ordinary MP4 files and are not encrypted. Whoever can open the folder can watch them.
## limits | What it is not
The second copy does not appear in **Playback** by itself. Open its files with any video player. It is a copy of the recordings, not of cameras and settings. When the subscription ends nothing more is copied. The copies already made stay.
