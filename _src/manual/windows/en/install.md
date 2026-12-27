t: Install a camera recorder on a PC: ProSight for Windows
d: How to download and install ProSight on Windows 10 or 11, what the unknown publisher warning means, when it is better to wait, and what the installer does.
h1: Installing
lede: One installer, no administrator needed. Windows warns about an unknown publisher, because the beta is not signed yet.
## download | Download
Get the installer only from the [ProSight for Windows](https://prosight.dimitec.ca/windows/) page. The file is called `ProSight-Setup-0.5.0.exe`. The page also shows its SHA-256 number. To compare it, open PowerShell in the folder with the file and type `Get-FileHash ProSight-Setup-0.5.0.exe`. If the two numbers differ, do not open the file. Download it again.
## warning | The warning by Windows
Windows shows a warning about an unknown publisher. It appears because this beta version has no publisher's signature yet. If you downloaded the file from the page above, choose **More info** and then **Run anyway**.
> If Smart App Control is switched on, expect Windows to block the installer or parts of the program. Leave your protection switched on. Do not turn off Smart App Control, your virus scanner or any other protection for ProSight. Wait for the version that is being prepared for the Microsoft Store.
## steps | Install
1. Open the installer.
2. Choose the folder for the program, or keep the one suggested. This is not the folder for recordings. You choose that later under **Settings**.
3. Wait until it has finished and start ProSight.
ProSight is installed for your Windows user only. Other people who sign in to this PC with their own Windows user do not have it.
## what | What the installer does and does not do
| Subject | What happens |
| Older version | If ProSight is running, it is asked to finish its recordings and close. Then its files are replaced. Cameras, settings and recordings stay |
| Windows Firewall | Nothing is opened. Windows asks you when you switch on [viewing from other devices](network-viewing) |
| Starting with Windows | Off until you [switch it on](first-start#autostart) |
| Automatic updates | There are none. See [Updating](update) |
| Account | None is needed |
## next | Next
Go on with [the first start](first-start).
