t: Loitering detection on a camera: ProSight for Windows
d: An alert when somebody stays in an area longer than you allow, with ProSight for Windows: seconds, times, when a stay ends, and what gets recorded.
h1: Staying too long
lede: An alert when the same person stays in an area longer than the time you set. Walking about in it is staying too.
{P} The function in this chapter needs the ProSight subscription.
![rule-staying.png] A doorstep, watched only at night.
## set | Set it up
| Setting | What it does | Default | Range |
| **longer than … seconds** | The time after which the alert begins | 60 | 1 to 86400 (24 hours) |
| Whom it is for | **People**, **Vehicles**, **Animals** | People | At least one |
| When | **At all times**, **Only at these times** | **At all times** | |
Choose the time longer than an ordinary visit. Somebody who rings and waits stands at a door for a minute or two.
## alert | One stay is one alert
The alert begins when the time is up. It says since when they were there, and it ends when they are gone.
![event-staying.png] The alert under Events.
- Somebody who walks past in front does not interrupt it.
- A stay is over when the person has not been seen for more than 5 seconds. For a vehicle it is 10 seconds.
- If the PC had no time to look, or the camera was away for a moment, that time is not counted. After 60 seconds without a look the stay ends, because nobody can know whether it is still the same person.
- After a restart of ProSight the time goes on by the same rule.
## limits | What to know
It cannot tell people apart. Two who change places close together may be taken for one who stayed. People who are hidden for a while begin anew.
The alert is always written into **Events**. For a notice by Windows, switch on [notices for movement](notifications#movement).
