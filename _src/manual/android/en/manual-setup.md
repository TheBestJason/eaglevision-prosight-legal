t: Manual camera setup in ProSight: port, path and login
d: Every field of the Manual Setup screen in ProSight: brand preset, IP address, port, stream path, credentials in the path, microphone, speaker and test.
h1: Manual setup (advanced)
lede: Every part of the camera's address as its own field, with the finished address shown while you type.

## open | Open the screen

On the pairing screen, tap **Manual setup (advanced)**.

![manual-setup.jpg] Manual setup

## fields | The fields

| Field | What to enter |
| Fill from a brand preset (optional) | Choose the maker. This fills in the port and the usual path. You can change both afterwards. |
| Name | The name shown in the live view and in alerts |
| IP address | The address of the camera, for example `192.168.1.64` |
| Port | 554 unless the camera uses another one |
| Stream path | The part after the address, for example `/stream1`. After you chose a brand, the button with three dots lists the other paths it uses. |
| Username, Password | The login of the camera. **SHOW** and **HIDE** make the password readable or hide it again. |

![brand-preset.jpg] Choosing a brand preset

## switches | The switches

| Switch | When to turn it on |
| Credentials in the path | For Hiseeu, Escam and other Xiongmai cameras, which expect the login inside the path. |
| Camera has a microphone | The camera sends sound. Needed for Sound detection. |
| Camera has a speaker | The camera can play sound. Turns on **Talk**. |

## test | Test and add

**Stream address** shows the complete address that will be used. It contains the password in readable form, so look who is next to you. Tap **Test and add**: the app contacts the camera and saves it only if it answers. If it does not, the message says why and the fields stay as they are, so you can correct one thing and try again.
