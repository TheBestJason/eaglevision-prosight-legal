t: Sound detection for IP cameras with ProSight
d: Let ProSight alert you when it gets loud at a camera. Set how many decibels above the room and how long the sound must last.
h1: Sound detection {P}
lede: The app listens through the camera's microphone and reports a sound that is clearly louder than usual and lasts long enough.

## on | Turn it on

1. Open **Settings**.
2. Turn on **Sound detection**.
3. Set the two sliders below it.

![settings-sound.jpg] The two sliders

The camera needs a microphone that is switched on. Some cameras have a separate setting for sound in the stream.

## sliders | The two sliders

| Slider | Range | Default | What it does |
| Alert when sound rises above the room by | 6 to 30 dB | 18 dB | How much louder than the usual background it must be |
| and it lasts at least | 0.2 to 5.0 seconds | 1.5 seconds | How long the sound must go on |

The first value is counted from the usual level of the room, not from silence. That is why the same setting works in a quiet garage and next to a busy road.

| Decibels | Result |
| 6 to 10 | Very sensitive. Small noises are reported. |
| 11 to 20 | A clear noise |
| 21 to 30 | Only something really loud |

## tune | Find the right values

1. Start with the standard values.
2. Make a test sound next to the camera, as loud and long as what you want to hear about.
3. No alert: lower the decibels. Too many alerts: raise the seconds first, then the decibels.

## limits | Limits

The app reports that it is loud, not what made the noise. Wind on an outdoor microphone and rain on a metal roof can cause alerts.
