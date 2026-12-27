t: All settings, defaults and limits: ProSight for Windows
d: Every setting of ProSight for Windows in one list with its default and range: storage, movement, detection, second copy, network, cameras, rules, counting.
h1: All settings, defaults and limits
lede: For looking things up. The links lead to the explanations.
## storage | Settings page: Where recordings go
| Setting | Default | Range |
| [Folder](storage-space#folder) | `Videos\ProSight` | A folder you may write to |
| [Space for recordings](storage-space#folder) | Half of what is free beyond the reserve | From 1 GB |
| [Add a folder on another disk](several-disks) {P} | None. A new one starts with 50 GB | Up to 8 more |
| [When the space is full](storage-space#full) | **Delete the oldest recordings** | Or **Stop recording** |
| [Always leave free on the disk](storage-space#folder) | 10 GB | From 1 GB |
| [Keep recordings for](keep-recordings#days) | 3 days. With the subscription as long as there is room | 1 to 365 days, or as long as there is room {P} |
| [Length of each file](keep-recordings#length) | 10 minutes | 5, 10, 15, 30, 60 |
## movement | Settings page: Movement
| Setting | Default | Range |
| [Keep before movement](movement#before-after) | 5 seconds | 0 to 60 |
| [Keep after movement](movement#before-after) | 10 seconds | 0 to 300 |
| [Notify me when a camera sees movement](notifications#movement) {P} | Off | On, off |
| [Only for what detection finds](notifications#movement) | On | On, off |
## detection | Settings page: People, vehicles and animals
| Setting | Default | Range |
| [Model](detection-model) | **Standard** | **More accurate** {P} |
| [Use the graphics chip](graphics-chip) {P} | Off | On, off, and which chip |
| [Processor time it may use](detection#processor) | 30% | 5 to 80% |
## copy | Settings page: Second copy {P}
| Setting | Default | Range |
| [Make a second copy](second-copy) | Off | On, off |
| Folder | None | Another disk, or a network folder |
| At most | 100 GB | From 1 GB |
| What is copied | **People, vehicles and animals, and what a rule caught** | Or **Any movement** |
## network | Settings page: Viewing on the home network {P}
| Setting | Default | Range |
| [Let other devices at home look](network-viewing) | Off | On, off |
| [Name](network-users) | None | Up to 40 characters |
| Password | None | 10 to 200 characters |
| Rights | **Look only**. The first is an admin | Two choices |
| Cameras | **All, also those added later** | All, or single ones |
## language | Settings page: Language

| Setting | Default | Range |
| [Language](first-start#language) | The language of Windows or of the browser, otherwise English | English, 简体中文, فارسی |

## program | Settings page: This program
| Setting | Default | Range |
| [Start with Windows and record in the background](first-start#autostart) | Off | On, off |
## camera | Settings of a camera
| Setting | Default | Range |
| [Record](recording-modes) | **Record events** | Events, all the time, schedule {P}, not at all |
| [Times](recording-schedule) {P} | Mon to Fri, 18:00 to 08:00 | Up to 50 |
| [What counts as an event](recording-modes#what-counts) | **Any movement** | Two choices |
| [Record sound](recording-modes#sound) | On | On, off |
| [Mark movement on the timeline](movement#mark) | On | On, off |
| [Tell me when this camera is covered …](covered-or-moved-camera) | On | On, off |
| [Also note what the camera notices itself](camera-events) | Off | On, off |
| [Sensitivity to movement](movement#sensitivity) | 50 | 1 to 100 |
| [What to look for](detection#camera) | People, vehicles | People, vehicles, animals |
| [How sure it has to be](detection#sure) | 50% | 20 to 95% |
| [Record to](keep-recordings#one-camera) {P} | The first folder | Your folders |
| [At most](keep-recordings#one-camera) {P} | The limit of the folder | A number of GB |
| [Keep for](keep-recordings#one-camera) {P} | As for all cameras | 1 to 3650 days |
| [ONVIF port](camera-settings#connection) | As found | 1 to 65535 |
## rules | Security rules {P}
| Rule | Default | Range |
| [Zone](zone) | Is inside, people and vehicles | Inside, enters, leaves |
| [Line](line) | Both ways, people and vehicles | Both, towards A, towards B |
| [Staying too long](staying-too-long) | 60 seconds, people | 1 to 86400 seconds |
| [No parking zone](no-parking-zone) | 5 minutes, vehicles | 1 to 1440 minutes |
| [Too many people](too-many-people) | More than 5 for 10 seconds | 1 to 100 people, 1 to 86400 seconds |
| [Counting line](counting-line) | People | In and out can be swapped |
| Corners of an area | | 3 to 20 |
| Times when it applies | At all times | Up to 50 |
## live | Live and Counting
| Setting | Default | Range |
| [Layout](layouts) | **Automatic** | 2 × 2, 3 × 3, 4 × 4, one large {P} |
| [Move on](layouts#move-on) {P} | **Never** | 5, 10, 20, 30, 60 seconds |
| [Nobody is inside at](counting-page#settings) {P} | 4:00 | Any time |
| [Tell me when more than … are inside](counting-page#settings) {P} | Off | From 1 |
## limits | Limits
| What | Limit |
| Cameras | 4, with the subscription 32 {P} |
| Cameras played together | 1, with the subscription 4 {P} |
| Rules on one camera | 16 {P} |
| Zoom | 8 times |
| Clip | 10 seconds to 24 hours {P} |
| Events of cameras that never record | Kept for 30 days |
| Problems | Kept for 90 days |
| Working without internet with a subscription | 14 days |
