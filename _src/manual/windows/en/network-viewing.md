t: View cameras from a phone at home: ProSight for Windows
d: Open live view and recordings of your PC recorder on a phone at home with ProSight for Windows: password, address, fingerprint and Windows Firewall.
h1: Viewing from other devices at home
lede: A phone, tablet or second computer in your home network can open ProSight in its browser. Nothing has to be installed on it.
{P} The function in this chapter needs the ProSight subscription.
> For your home network only. Do not open a port for it in your router, and do not put it on the internet. ProSight refuses addresses that are not from a home network, but that does not replace keeping it at home.
## on | Switch it on
Do this on the PC that records.
1. On the **Settings** page, go to **Viewing on the home network**.
2. Choose **Add an admin, to begin with**. Enter a name and a password of at least 10 characters, twice, and choose **Save**. More about this under [Names and passwords](network-users).
3. Tick **Let other devices at home look**. Read the box and choose **Switch it on**.
4. If Windows asks about **Node.js** and **mediamtx**, allow both on **private** networks and not on public ones.
![network-off.png] Before the first admin is added.
![network-switch-on.png] What you should know before switching it on.
## address | Open it on the other device
![network-on.png] The address for the other device, and the fingerprint of the certificate.
1. Connect the phone to the same network as the PC. A guest network usually keeps devices apart.
2. Type the address exactly as shown, with `https://` and the number at the end, for example `https://192.168.1.20:47827`.
3. The browser warns you the first time. Compare the fingerprint first, as described below.
4. Sign in with a name and password from the list. Go on with [On a phone or tablet](view-on-a-phone).
In the router, reserve a fixed address for the PC, or the address will change some day.
## fingerprint | Why the browser warns
The connection is encrypted with a certificate made on your PC. No outside authority has signed it, and that is what the browser warns about. To make sure that you are really connected to your PC:
1. On the warning page, open the details of the certificate and find its SHA-256 fingerprint.
2. Compare it with the one on the **Settings** page of ProSight.
3. Go on only if they are the same. In most browsers this is under **Advanced**.
The certificate is good for 820 days and is renewed in its last month. Each device then warns once more.
## firewall | Windows Firewall
ProSight does not change the firewall. Two programs have to be let through on private networks:
| Program | Port | For |
| Node.js | TCP 47827 | The pages, pictures and recordings |
| mediamtx | UDP 47826 | Live video. Without it live video still comes, one to two seconds later |
If you chose wrongly when Windows asked, search in the Start menu for "Allow an app through Windows Firewall", and tick both programs in the column **Private**. Also check that Windows treats your home network as a private one, under Settings, Network & internet.
Do not switch the firewall off.
## messages | Messages
| Message | What to do |
| Add an admin with a password first. | Begin with step 2 |
| Port 47827 is used by another program. | Close the other program, or restart the PC |
| This PC is in no network at the moment. | Connect it |
| Closed, because the subscription has ended. Names and passwords are kept. | It opens again with the subscription |
More under [Network and account problems](network-and-account-problems).
## off | Switch it off
Take the tick away. Everybody who is watching is disconnected at once. Names and passwords stay.
