t: Data folder, log file and ports: ProSight for Windows
d: Where ProSight for Windows keeps its settings, database, event pictures and log, which network ports it uses, and what to look at before sending the log.
h1: Files, log and network ports
lede: Where everything is, for backups, for support, and for people who look after networks.
## folder | The data folder
Press the Windows key and R, and enter `%LOCALAPPDATA%\EagleVision ProSight`.
| Name | Content |
| `eaglevision.db` and files that begin the same | Cameras, settings, rules, the lists of recordings, events, problems and counted numbers |
| `events` | The pictures of events |
| `prosight.log`, `prosight.log.old` | The [log](#log) |
| `secret.key` | Belongs to the database. Without it the camera passwords in it cannot be read |
| `account.key`, `account.bin` | The sign-in. They work only on this PC and for this Windows user |
| `runtime`, `window` | Working files of the program |
Do not change anything in it while ProSight is running. For a backup, quit ProSight first and copy the whole folder. It contains access to your cameras, so keep the copy safe.
Recordings are not in this folder. See [The recording files](recording-files).
## log | The log
ProSight writes what it does into `prosight.log`. At 5 MB it begins a new file and keeps the one before as `prosight.log.old`. Open it with Notepad. The newest lines are at the end.
Passwords in camera addresses are replaced before anything is written. **Names and addresses of your cameras can be in it.** Read through it before you give it to somebody.
## support | Write to support
Send to [support@dimitec.ca](mailto:support@dimitec.ca):
- the version, from the top bar
- the model of the camera, if it is about one
- what you did, what you saw, and the exact message
- the last part of the log, looked through by you
Never send passwords.
## ports | Network ports
| Port | For | Reachable from |
| TCP 47821, or another free one | The program window | This PC only |
| TCP 47827 | [Other devices at home](network-viewing) | The home network, only while switched on |
| UDP 47826 | Live video for these devices | The same |
| TCP 554 to the camera | Video over RTSP. The camera may use another | From the PC to the camera |
| ONVIF port of the camera, often 80, 8000 or 2020 | Streams, turning, events | From the PC to the camera |
| UDP 3702 | The network scan | Inside the home network |
## encryption | Is it encrypted?
Recordings, exported clips and second copies are ordinary files and are not encrypted. If the PC or a disk could be stolen, switch on BitLocker or device encryption in Windows.
