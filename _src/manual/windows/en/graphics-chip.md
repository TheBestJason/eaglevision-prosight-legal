t: Detection on the graphics chip: ProSight for Windows
d: Let the graphics chip do the detection in ProSight for Windows: the test before it is used, how to read the result, several chips, and what if it fails.
h1: Use the graphics chip
lede: The graphics chip can take detection off the processor. What you gain is a freer processor, not more cameras.
{P} The function in this chapter needs the ProSight subscription.
## on | Switch it on
1. On the **Settings** page, go to **People, vehicles and animals**, **Where it runs**.
2. Tick **Use the graphics chip**. A test begins. The first time it can take a few minutes.
3. Read the result, then choose **Save**.
![graphics-testing.png] The test runs before the chip is used.
![graphics-tested.png] A chip that passed. Name and numbers are an example.
In the test the chip and the processor look at the same pictures. A chip that gives different answers is not used. The result says how long a picture takes with each, and how much less the processor has to do.
## chip | Several chips
If the PC has more than one, a list appears. **The quickest: …** takes the best one that passed. You can also choose one yourself. A chip that did not pass is marked and cannot be chosen.
## result | What it can say
| Message | What to do |
| … the same answers as the processor. | It can be used |
| But it would look at fewer pictures … | It works, but the processor alone does more. Better leave it off |
| No graphics chip that can be used was found on this PC. | Detection stays on the processor |
| The graphics chip cannot be used on this PC. | The same. The reason is given |
| A test is already running. Wait for it to finish. | Wait some minutes |
## fails | If it stops working
Graphics chips can drop out, for example when a driver is updated or after the PC slept. ProSight tries once more. If it fails again within ten minutes, detection goes on with the processor, and "Detection is back on the processor" appears under [Problems](problems). Recording is not affected. To try again, switch it off and on on the **Settings** page.
If the chip or its driver has changed, the test is repeated by itself.
## privacy | Microsoft DirectML
Your pictures stay on this PC. The chip is used through DirectML, a part of Windows made by Microsoft. DirectML may report to Microsoft how it is used. If you do not want that, leave this setting off.
## other | Not to be confused
This setting is only for detection. The name of an encoder in the [top bar](window-and-tray-icon#dots) is about converting H.265 for live view, which ProSight chooses by itself.
