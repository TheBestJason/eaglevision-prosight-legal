t: Crowd alert on a camera: ProSight for Windows
d: An alert when more people than you allow are in an area at once, with ProSight for Windows: number, seconds, where it works, and where it does not work.
h1: Too many people
lede: An alert when more people than you allow are in an area at the same time.
{P} The function in this chapter needs the ProSight subscription.
![rule-crowd.png] An area in the garden with a limit of five people.
## set | Set it up
| Setting | What it does | Default | Range |
| **more than …** | How many may be there without an alert | 5 | 1 to 100 |
| **for … seconds** | How long it has to be so | 10 | 1 to 86400 (24 hours) |
| Whom it is for | **People**, **Vehicles**, **Animals** | People | At least one |
| When | **At all times**, **Only at these times** | **At all times** | |
"More than 5" begins with the sixth person. The seconds keep a short meeting from causing an alert.
## alert | What you get
An event of its own, under **Events**, **Too many people**. The notice says for example: 6 together in "Lawn".
## limits | Where it works
It counts whom it can see. People who hide each other are not all seen, so in a dense group the number is too low. A camera that looks down at an angle from high up sees more of them. For small numbers in open places it is useful. It does not measure crowds, and it is no means of keeping to a limit on visitors.
To know how many are in a building, use a [Counting line](counting-line) at each entrance.
