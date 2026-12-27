t: Where recordings are saved as MP4: ProSight for Windows
d: The folders and file names of ProSight for Windows recordings, how to open the MP4 files without the program, and what not to rename, move or delete.
h1: The recording files
lede: Recordings are ordinary MP4 files. You can open them without ProSight.
## layout | Folders and names
A recording has a path like this, inside the folder you set under **Settings**:
`Front door [1a2b3c4d]\2026-12-26\2026-12-26 14-10-00 -0500.mp4`
| Part | Meaning |
| `Front door [1a2b3c4d]` | One folder per camera. The part in brackets tells ProSight which camera it is |
| `2026-12-26` | One folder a day |
| `14-10-00 -0500` | When the file begins, and the difference to world time at that moment |
| `Exports` | [Clips](export-a-clip) you exported. Never cleared |
| `.partial` | Files that are being written right now. Leave them alone |
## open | Open them
Open a file with any video player. For H.265 the player needs a decoder for it. The video is what the camera sent, without a second compression.
## touch | What you may do in Explorer
| Action | Result |
| Copy a file | No problem |
| Delete a file | It disappears from **Playback** after the next start of ProSight. Better: [delete it in Playback](protect-and-delete#delete) |
| Rename a file or folder | ProSight no longer finds it. Copy it, and rename the copy |
| Move the whole folder to another disk | See [Move to another PC](move-to-another-pc#folder) |
## crash | After a power cut
At the next start ProSight goes through the unfinished files in `.partial`, repairs what can be repaired and puts it in its place. Usually only the last seconds before the cut are missing. For the time without power, **Problems** shows "ProSight was not running".
