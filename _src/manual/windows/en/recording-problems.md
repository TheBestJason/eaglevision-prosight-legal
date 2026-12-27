t: Missing recordings and too many events: ProSight for Windows
d: Fix recording problems in ProSight for Windows: missing recordings, a full disk, too many or too few events, people not recognised, playback and high load.
h1: Recording problems
lede: Look for what you see. Problems and the camera's own status line usually name the reason.
## missing | Recordings are missing
1. Open **Events**, [Problems](problems), and look at the time in question.
2. "ProSight was not running": the PC was off, asleep, or nobody had signed in to Windows. Set [sleep to Never](first-start#sleep) and tick [Start with Windows](first-start#autostart).
3. "… is offline" or "is not recording": see [Camera problems](camera-problems#offline).
4. No problem listed: the camera records only events, and nothing was noticed. Raise the [sensitivity](movement#sensitivity), or choose **Record all the time**.
5. **Only when people or vehicles are seen** is chosen: detection may have missed it. Choose **Any movement**.
6. Older days are missing: the space or the number of days was reached. [How long recordings are kept](keep-recordings)
## folder | "The recording folder is not available"
The disk is not connected, or has another letter than before. Connect it again. In Windows, Disk Management can give it its old letter. Recording goes on by itself.
## full | Recording has stopped: no space
- Look at the bar under [Where recordings go](storage-space#bar). Are other files filling the disk?
- Raise **Space for recordings**, if the disk has room.
- Choose **Delete the oldest recordings** instead of **Stop recording**.
- Stop protecting old recordings, and delete clips you no longer need from the folder `Exports`.
## many | There are too many events
- Lower **Sensitivity to movement** in steps of 10.
- Leave **Show all movement** off under **Events**.
- Draw a [zone](zone) around what matters. {P}
- Clean the lens, and keep branches out of the picture. [Fewer false events](movement#fewer)
## few | Something moved, but there is no event
- **Events** shows only people and vehicles at first. Choose **Show all movement**.
- Raise the sensitivity.
- **Mark movement on the timeline** has to be ticked.
- Small or slow things far away are often too little change. Move the camera closer.
## detection | People or vehicles are not recognised
- **Look for them when something moves** has to be ticked in the camera's **Settings**, and **People** or **Vehicles** chosen.
- Lower **How sure it has to be**.
- With a zone or line, only what they catch counts. Are the feet inside? [Security rules](security-rules#feet)
- Far away, at night, or from straight above much is missed. The [more accurate model](detection-model) misses less. {P}
- Read the line at the end of **People, vehicles and animals** on the **Settings** page. If it gives an error, restart ProSight.
| Message | What to do |
| The detection model is damaged. Install ProSight again. | [Install](update) the same version over itself |
| This copy of ProSight does not include the detection model yet … | Get the installer from our page and install it |
| Detection is not working | Restart the PC. If it stays, write to support with the end of the [log](files-and-log#log) |
## slow | The PC is slow or loud
- Close the window. Recording goes on, and live video no longer has to be shown.
- Give every camera a [sub stream](main-and-sub-stream) in H.264.
- Lower **Processor time it may use**. More pictures are then skipped.
- Go back to the **Standard** model, or let the [graphics chip](graphics-chip) do the detection. {P}
- Take off **Look for them when something moves** where you do not need it.
## play | A recording cannot be played
- "This recording cannot be played here": download it and open it in another player. H.265 needs a decoder.
- The newest seconds of a recording can be played a few seconds later.
- A file that was renamed or moved in Explorer is not found any more. [The recording files](recording-files#touch)
## clip | A clip begins too early or has jumps
It begins at the key frame before your start. Jumps are times without a recording. [Export a clip](export-a-clip#know)
