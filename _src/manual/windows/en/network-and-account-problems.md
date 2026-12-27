t: Phone cannot connect, no subscription: ProSight for Windows
d: Fix network and account problems in ProSight for Windows: the phone cannot open the page, certificate warning, firewall, sign-in, codes and Check again.
h1: Network and account problems
lede: For viewing from other devices, signing in, installing and starting.
## phone | The phone cannot open the page
Check in this order:
1. Is the PC on and awake, and does ProSight run?
2. Is **Let other devices at home look** ticked on the **Settings** page, without a message in red?
3. Is the phone in your Wi-Fi, not in the guest network and not on mobile data? Switch off a VPN on the phone.
4. Did you type the address with `https://` and `:47827`?
5. Has the address of the PC changed? Compare it with the **Settings** page.
6. Does the [firewall](network-viewing#firewall) allow Node.js on private networks?
7. Does Windows treat your network as private?
## warning | The browser warns about the certificate
This is expected the first time. [Compare the fingerprint](network-viewing#fingerprint), and go on only if it is the same. If the warning comes back after a long time, the certificate was renewed. Compare again.
## video | Pages open, but live video is slow or late
Allow mediamtx in the firewall (UDP 47826). Choose **Low quality**. Go closer to the access point.
## locked | "Too many wrong passwords"
Wait for the time shown, up to 15 minutes. If the password is lost, set a new one [on the PC](network-users#change).
## nothing | "There is no camera for you to look at"
This person was given no camera, or theirs were removed. Choose **Change** beside the name on the PC.
## answer | "ProSight does not answer"
The PC is off, asleep, or ProSight was closed.
## subscription | The subscription is not recognised
1. Is it the **same account** as on the phone? Compare the e-mail address under **Account** in both.
2. Choose **Check again**.
3. Is the PC online, and are its date and time right?
4. In the Android app, is the subscription active, and is the app signed in to an account?
5. Still nothing: write to support, with the e-mail address of your account, but without your password.
## code | No code arrives
Look in the junk folder, wait some minutes, and choose **Send another code**. Only the code of the newest e-mail is valid. Check the address for mistakes.
## install | Windows blocks the installer or the program
See [The warning by Windows](install#warning). If Smart App Control blocks it, leave it on and wait for the version for the Microsoft Store.
## start | ProSight does not open
- Look for its icon beside the clock, also behind the small arrow. It may be running already.
- Quit it there, wait 20 seconds, and start it again.
- "ProSight is not recording": the recorder could not start. The end of the [log](files-and-log#log) says why. A full system disk is a common reason.
- Install the same version over itself. Your data stay.
## support | It still does not work
Write to [support@dimitec.ca](mailto:support@dimitec.ca). [What to send](files-and-log#support)
