t: Pair an ONVIF or RTSP camera with ProSight
d: How ProSight finds cameras on your Wi-Fi, what the list shows, how to sign in to a camera, what the messages mean and how places are given out.
h1: Pair a camera
lede: The app searches your own network, lists what it finds, and asks for the camera's password.

## open | Open the pairing screen

Open the **Devices** tab. The left half shows cameras that were found, the right half the cameras you already have.

![search-found.jpg] Found cameras on the left, paired cameras on the right

## search | How the search works

The search starts when you open the screen and uses two ways at the same time:

- It asks all devices on the network to report over ONVIF. This usually takes about a second.
- It also tries every address of your network and keeps those that really answer as a camera. Such entries carry the words "found by scan".

The search never tries a password. Tap **Search again** after you have changed something in the camera or the router.

| In the list | Meaning |
| First line | The name or model the camera reports, otherwise its address |
| Address, such as 192.168.1.101 | Where the camera is on your network |
| Brand name | The maker the app recognised. It uses this to suggest the right path and login. |
| found by scan | The camera did not report itself; the app found it by trying addresses |
| two-way audio | The camera says it has a speaker |

## sign-in | Sign in to the camera

1. Tap **Pair** next to the camera.
2. Enter the camera's own username and password. For some brands the factory login is filled in already.
3. Tap **Pair**.

![camera-login.jpg] Signing in to a camera

A small line below a camera offers **Try … default password** when its maker published one. It tries only the few logins the maker published, and only when you tap it.

> Most cameras lock their account after about five wrong passwords, for some minutes or until a restart. Look the password up instead of guessing. See [Camera passwords](camera-passwords).

If a camera has no ONVIF, **Pair** opens the form for an RTSP address with the usual path of that brand filled in. See [Add a camera by RTSP URL](add-by-rtsp-url).

## result | The result

The app reads the camera's streams, checks that the picture really arrives, and only then saves the camera.

![paired.jpg] The camera is ready

**Pairing Failed!** comes with the reason. The most common ones are explained under [Pairing fails](troubleshooting#pairing-fails).

## places | Places and names

You can pair up to eight cameras. Each gets the lowest free channel, CH1 to CH8, and keeps it. Give the camera a name you will recognise in an alert, such as Front door or Garage: [Change or remove a camera](edit-or-remove-a-camera).

## lookup | Look up my camera

**Look up my camera** opens a web page in the browser where you can search for your model and read which settings it needs. Use it when the search finds nothing: many cameras are delivered with ONVIF or RTSP turned off.
