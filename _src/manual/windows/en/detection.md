t: Person and vehicle detection on a PC: ProSight for Windows
d: How ProSight for Windows recognises people, vehicles and animals on your own PC: switching it on, how sure it has to be, processor time, and its limits.
h1: People, vehicles and animals
lede: When something moves, ProSight looks at the picture and says what it is. It does this on your PC. No picture is sent anywhere, and no internet is needed.
> Detection makes mistakes. It misses people and vehicles, and it takes things for people that are none. It misses more at night, in rain, far away, when people hide each other, and when the camera looks straight down. It is not an alarm system.
## camera | Settings for each camera
Open the camera's **Settings** and go to **People, vehicles and animals**.
![camera-detection.png] What to look for, how sure it has to be, and the picture for security rules.
| Setting | What it does | Default | Range |
| **Look for them when something moves** | Switches detection on for this camera | On | On, off |
| **People**, **Vehicles**, **Animals** | What counts. At least one stays chosen | People and vehicles | |
| **How sure it has to be** | See below | 50% | 20 to 95%, in steps of 5 |
Vehicles are cars, trucks, buses, motorcycles and bicycles. Animals are kinds such as cats, dogs, birds and horses.
## sure | How sure it has to be
For everything it finds, the program says how sure it is. What is below your number is ignored.
| You see | Try |
| A bush or a door handle is called a person | A higher number, such as 60 or 65% |
| People are often only "Movement" | A lower number, such as 40% |
The number is not a measure of how often it is right. 50% does not mean that every second answer is wrong.
## what-for | What it is used for
- Events get a name, and you can [filter by it](events#filters).
- The [timeline](timeline#colours) shows people, vehicles and animals in their own colours.
- [Event recording](recording-modes#what-counts) can keep only people and vehicles.
- [Notices](notifications#movement) can leave out plain movement. {P}
- [Security rules](security-rules) and [counting](counting-line) need it. {P}
## processor | Settings for all cameras
They are on the **Settings** page under **People, vehicles and animals**.
![settings-detection.png] The model, where it runs, and how much of the processor it may use.
| Setting | What it does | Default | Range |
| **Model** | [Standard or more accurate](detection-model) | **Standard** | Two choices. More accurate {P} |
| **Use the graphics chip** {P} | [Takes the work off the processor](graphics-chip) | Off | On, off |
| **Processor time it may use** | An upper limit for detection | 30% | 5 to 80%, in steps of 5 |
Below, a line shows how long a picture takes and how many of the last pictures had to be skipped. If many are skipped:
- Allow more processor time, if the PC has some to spare.
- Go back to the **Standard** model.
- Switch detection off for cameras that do not need it.
- Lower the [sensitivity](movement#sensitivity) of cameras that always see movement.
Recording always comes first. A picture for which there is no time is skipped, and that moment is kept as movement.
## not-working | When it does not work at all
Detection needs the Visual C++ runtime from Microsoft. If this PC does not have it, or only an old version, ProSight says so on the **Settings** page and in the settings of the camera. Install it from [Microsoft](https://aka.ms/vc14/vc_redist.x64.exe) and start ProSight again. Recording works without it.
## how | How it works
- It looks at the small stream of the camera, twice a second, and only while something moves. [Some rules](security-rules#still) also need looks at things that stand still.
- When several cameras see movement at once, they take turns.
- A parked car is not reported again each time a leaf moves.
- For all settings the picture of the [sub stream](main-and-sub-stream) decides. If somebody is only a few dots high in it, nobody can be recognised.
## not | What it does not do
It does not recognise faces or number plates, does not know whether it has seen somebody before, and does not notice parcels or other things left behind.
