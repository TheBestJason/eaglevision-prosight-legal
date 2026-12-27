t: Record events or 24/7 from IP cameras: ProSight for Windows
d: Continuous recording, events, a schedule or no recording: what each mode of ProSight for Windows keeps, how much space it takes, and which one to pick.
h1: When a camera records
lede: Each camera has its own way of recording. Choose it in the camera's settings under Record.
![record-mode.png] The four choices, with how far back each reaches on this disk.
## modes | The four choices
| Choice | What is kept | Good for |
| **Record events** | What moves, with the seconds before and after. Default | Most places |
| **Record all the time** | Everything | Places where nothing may be missing, if the disk is large enough |
| **Record on a schedule** {P} | Everything during [the times you set](recording-schedule) | Shops at night, hours when nobody is home |
| **Do not record** | Nothing | Watching only |
In all of them the video is stored exactly as the camera sends it, without converting it. The quality is that of the camera's main stream.
The number of days beside a choice is worked out from what your cameras really sent. It appears after about ten minutes of recording and is an estimate.
## events | How event recording works
ProSight receives the video all the time and holds the last seconds. When something moves, it keeps them, everything while it moves, and some seconds after. The rest is thrown away. The seconds are set for all cameras on the **Settings** page: [before 5, after 10](movement#before-after). Pieces are about 10 seconds long and begin at a key frame, so you often get a little more than you set.
> Event recording can miss something: a small or slow movement far away, or somebody who looks like the background. If you must not miss anything, record all the time. Movement is marked on the timeline there too.
## what-counts | What counts as an event
![what-counts.png] Any movement, or only people and vehicles.
| Choice | What is kept in event mode |
| **Any movement** | Everything that moves. People, vehicles and animals are named if they are recognised. Default |
| **Only when people or vehicles are seen** | Only movement in which detection finds what you look for. Takes less space |
With the second choice, what detection misses is not recorded and cannot be found again. Detection misses more at night and far away. Movement that the PC had no time to look at is kept to be safe.
## sound | Sound
**Record sound** is on by default. A camera without a microphone is recorded without sound. If you switch it off, later recordings are silent. Earlier ones keep their sound.
## states | What it says when it does not record
| Message | Reason |
| Outside the schedule. | Normal. It starts at the next time |
| Schedules are part of the subscription, so this camera records all the time. | The schedule is kept but not used |
| Not recording: this plan records 4 cameras. | There are more cameras than the plan records. Earlier recordings are kept |
| Paused: the space for recordings is full. | [Storage](storage-space#full) |
| Paused: this camera has reached its own limit. | [The camera's limit](keep-recordings#one-camera) |
| The camera rejected the user name or password. | [Camera problems](camera-problems#password) |
| The camera is not answering. | [Camera problems](camera-problems#offline) |
| The camera answers, but sends no picture. | Restart the camera, and check its stream settings |
| The recording folder is not available. | Connect the disk again |
If a camera sends nothing for 30 seconds, ProSight ends the connection and opens it again.
