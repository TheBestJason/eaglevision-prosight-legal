t: Parked vehicle alert on a camera: ProSight for Windows
d: An alert when a vehicle stands too long in an area, with ProSight for Windows: minutes, times, cars that change places, and what is recorded meanwhile.
h1: No parking zone
lede: An alert when a vehicle stands in an area longer than the minutes you allow: a drive, a gate, a turning space.
{P} The function in this chapter needs the ProSight subscription.
![rule-parking.png] A turning space in which vehicles may stand for five minutes.
## set | Set it up
| Setting | What it does | Default | Range |
| **longer than … minutes** | The time after which the alert begins | 5 | 1 to 1440 (24 hours) |
| Whom it is for | **People**, **Vehicles**, **Animals** | Vehicles | At least one |
| When | **At all times**, **Only at these times** | **At all times** | |
The rule does not know who may park there. Your own car causes an alert too. Limit the rule to times at which nobody should stand there, or draw the area so that your own place is outside.
## alert | One car is one alert
![event-parking.png] The alert under Events, with the time since when the vehicle was there.
- The vehicle has to stand in the same place. Driving slowly through the area is not parking.
- If something larger stands in front of it, the time goes on.
- If a car leaves and another takes its place, that is a new stay.
- If the camera was away or ProSight was closed, up to 15 minutes without a look are bridged, because a parked car is still in the same place.
## recorded | What is recorded
In event recording: the arrival, the moment the time was up, and the departure. The hours in between are not kept, unless something moves.
## limits | What to know
Cars standing close together can hide each other. At night only headlights may be visible. A camera that looks straight down recognises cars less well.
