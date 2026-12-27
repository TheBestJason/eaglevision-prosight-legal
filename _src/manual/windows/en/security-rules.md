t: Zones, lines and alerts for cameras: ProSight for Windows
d: Draw security rules on a camera picture in ProSight for Windows: the six kinds, how to draw and save them, days and times, and how they work together.
h1: Security rules
lede: Draw areas and lines on the picture of a camera, and say who counts there and when.
{P} The function in this chapter needs the ProSight subscription.
> Rules tell you what a camera saw. They are not an alarm system, and they do not know what is allowed. They make the same mistakes as [detection](detection).
## kinds | The six kinds
| Rule | It is met when | What it does |
| [Zone](zone) | somebody is inside, enters or leaves | Decides what counts as an event |
| [Line](line) | somebody crosses it | The same |
| [Staying too long](staying-too-long) | somebody stays longer than some seconds | An alert of its own |
| [No parking zone](no-parking-zone) | a vehicle stands longer than some minutes | An alert of its own |
| [Too many people](too-many-people) | more people than you allow are there | An alert of its own |
| [Counting line](counting-line) | somebody goes in or out | Numbers on the Counting page, no event |
## draw | Draw a rule
1. Open the camera's **Settings** and go to **Security rules**. **Look for them when something moves** has to be ticked.
2. Wait for the picture. If the camera does not answer, you can still draw on an empty area.
3. Beside **Draw:**, choose a kind.
4. For an area, click its corners on the ground, 3 to 20 of them, then **Done**. For a line, click where it begins and where it ends.
5. Give it a name, set it up in the line below the picture, and choose **Save** at the end of the window.
![rules-empty.png] The picture and the six kinds, before anything is drawn.
![rule-drawing.png] Three corners are set. Done closes the area.
**Cancel** or Esc stops drawing. A finished shape cannot be moved. Choose **Remove** and draw it again.
## settings | What every rule has
| Setting | What it does | Default | Range |
| Name | Used in events and notices | Such as "Zone" or "Watched area" | Up to 60 characters |
| **People**, **Vehicles**, **Animals** | Whom it is for | Depends on the kind | At least one |
| When it applies | **At all times** or **Only at these times** | **At all times** | Up to 50 times |
| **Remove** | Deletes the rule | | |
A camera can have up to 16 rules.
![rules-several.png] Several rules on one camera, each with its own line of settings.
## times | Only at certain times
Choose **Only at these times**. Every day from 22:00 to 06:00 is filled in. Change days and times as in a [recording schedule](recording-schedule#rules). Outside its times a rule does nothing.
## feet | Where somebody is
What counts is where the feet or wheels are: the middle of the lower edge of the box around them. So draw areas **on the ground**, not around heads. If a hedge hides the feet, the place is wrong.
## together | How rules work together
- With a zone or line, **only what one of them catches counts** as a person or vehicle. Somebody elsewhere in the picture is then plain movement. With several, one is enough.
- Outside the times of a zone or line nothing counts because of it.
- Alerts and counting lines take nothing away. They never make less be recorded or reported.
## still | Things that stand still
Detection normally looks only when something moves. For alerts it also looks by the clock: every 30 seconds when nobody is there, every 2 seconds while somebody is in a watched area, and every 5 to 20 seconds for a parked vehicle. This takes part of the same processor time.
## recorded | What is recorded
In event recording an alert keeps three moments: when they came, when the time was up, and when they left. The hours in between are not kept, unless something moves. If you need everything, choose **Record all the time**.
## moved | Move the camera, draw again
Rules belong to the picture. If the camera is turned or moved, they no longer fit. ProSight can [tell you](covered-or-moved-camera) when that happens.
When the subscription ends the drawings stay and the rules stop. What they found stays too.
