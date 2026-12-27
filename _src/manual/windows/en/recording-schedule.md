t: Record IP cameras on a schedule: ProSight for Windows
d: Set the days and hours at which a camera records with ProSight for Windows: times past midnight, whole days, several blocks, clock changes, and examples.
h1: Record on a schedule
lede: The camera records everything during the times you set, and nothing outside them.
{P} The function in this chapter needs the ProSight subscription.
## set | Set the times
1. Open the camera's **Settings**.
2. Under **Record**, choose **Record on a schedule**.
3. Choose the days, and the times beside them.
4. Choose **Add another time** for more. Then choose **Save**.
![schedule.png] Weekday nights from 18:00 to 08:00, and the whole weekend.
| Control | What it does |
| **Sun** to **Sat** | The days on which this time **begins**. Blue is chosen |
| From, to | Beginning and end, by the clock of this PC |
| **ends the next morning** | Appears when the end is earlier than the beginning |
| **Remove** | Deletes this time |
| **Add another time** | Adds a block. It starts with Saturday and Sunday, all day |
The first time is filled in as Monday to Friday, 18:00 to 08:00. Up to 50 times can be set for a camera.
## rules | How times are read
- The same beginning and end, such as 00:00 to 00:00, means **the whole day**.
- A time that ends the next morning belongs to the day on which it begins. Friday 18:00 to 08:00 ends on Saturday morning.
- Times may overlap. The camera records if any of them applies.
- The clock of the PC counts, also when it changes to summer time and back. Whether you see 6 PM or 18:00 depends on Windows.
## examples | Examples
| Wish | Days | From, to |
| Shop closed at night, all week | All | 19:00 to 07:00 |
| Nobody home on workdays | Mon to Fri | 08:00 to 17:30 |
| The whole weekend | Sat, Sun | 00:00 to 00:00 |
## events | Schedule and events
A schedule records **everything** in its times. Recording only events, and only at certain times, is not possible in one camera's settings. If you want fewer notices at certain times instead, use [times in a security rule](security-rules#times).
Outside the schedule movement is still noticed and appears in **Events**, marked "Not recorded", as long as **Mark movement on the timeline** is on.
## ended | When the subscription ends
The times stay in the settings, but are not used. The camera then records **all the time**, so that nothing is missing without your noticing.
