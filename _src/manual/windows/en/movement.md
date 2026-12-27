t: Motion detection settings explained: ProSight for Windows
d: Set motion detection in ProSight for Windows: sensitivity, the seconds kept before and after movement, notices, and how to get fewer false events.
h1: Movement: sensitivity and seconds
lede: ProSight looks at small pictures of each camera, two a second, and compares them. What changes is movement.
## sensitivity | Sensitivity to movement
Set it for each camera, in its **Settings**. The range is 1 to 100, and 50 is the default. A higher number means that smaller changes are enough.
| You see | Try |
| Events from leaves, rain or shadows | A lower number, in steps of 10 |
| People far away are missing | A higher number, in steps of 10 |
| Both at once | Look only at part of the picture with a [zone](zone) {P}, or point the camera differently |
Change it, wait a day, and look at **Events** with **Show all movement**. One change at a time tells you most.
## how | How it decides
- The change has to be there in two pictures one after the other. A single flash is ignored.
- If the whole picture changes at once, for example when a light goes on or the camera switches to night view, it is ignored.
- An event ends after 5 seconds without movement. If it goes on for more than 5 minutes, a new event begins.
- The [sub stream](main-and-sub-stream) is used if the camera has one.
## before-after | Seconds before and after
These are set once for all cameras, on the **Settings** page under **Movement**.
![settings-movement.png] The movement settings for all cameras.
| Setting | What it does | Default | Range |
| **Keep before movement** | How much of the time before an event is kept | 5 seconds | 0 to 60 |
| **Keep after movement** | How long recording goes on after it | 10 seconds | 0 to 300 |
| **Notify me when a camera sees movement** {P} | A [notice](notifications#movement) for events | Off | On, off |
| **Only for what detection finds** | Notices only for people, vehicles or animals | On | On, off |
More seconds before an event show where somebody came from. They matter only in event recording. A camera that records all the time has them anyway.
## mark | Mark movement on the timeline
This switch in the camera's settings is on by default. Without it a camera that records all the time has no events and no marks on the timeline, and detection has nothing to look at. A camera set to **Record events** always looks for movement, because it could not record without it.
## fewer | Fewer false events
- Clean the lens. Spider webs in front of night lights are the most common reason.
- Keep moving branches and busy streets out of the picture.
- Switch off a clock that is printed large into the picture.
- Look for [people and vehicles](detection) only, and leave **Show all movement** off.
