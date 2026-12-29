t: ProSight voor Windows: handleiding
d: ProSight op een pc installeren, RTSP- en ONVIF-camera’s toevoegen, opnemen, gebeurtenissen vinden, beveiligingsregels en personen tellen instellen, en thuis op je telefoon kijken.
h1: ProSight voor Windows: handleiding
lede: Van installeren tot personen tellen, stap voor stap. Voor versie 0.7.1 (bèta).
toc: Inhoud
plus: Plus
intro: Het programma is er in 14 talen, ook in het Nederlands; je kiest de taal onder **Settings**. Knoppen en instellingen staan hier vet, met de naam die ze in het programma hebben. De afbeeldingen tonen de Engelse versie. Wat met {P} is gemarkeerd, hoort bij Pro.
back: Over ProSight voor Windows

## install | Installeren en starten
1. Download het installatieprogramma van de pagina [ProSight voor Windows](../) en open het. Windows waarschuwt voor een onbekende uitgever, omdat de bèta nog niet is ondertekend. Op die pagina staat wat je dan doet en wanneer je beter kunt wachten.
2. Volg de stappen. Je hoeft geen beheerder te zijn; het wordt alleen voor jouw Windows-gebruiker geïnstalleerd.
3. ProSight opent in een eigen venster, met een pictogram naast de klok.
- Het venster sluiten stopt het opnemen niet. Klik daarvoor met rechts op het pictogram en kies **Quit and stop recording**.
- Wil je na elke herstart opnemen, open dan **Settings** en vink **Start with Windows and record in the background** aan. Het begint zodra je bij Windows bent aangemeld.
- Een pc in slaapstand neemt niets op. Zet de slaapstand in de energie-instellingen van Windows op ‘Nooit’ bij netstroom. Het scherm mag wel uitgaan.

## add | Een camera toevoegen
Houd de gebruikersnaam en het wachtwoord van de camera bij de hand. Bij veel camera’s moet je RTSP of ONVIF eerst aanzetten in de app van de maker of op de pagina van de camera. De [cameragidsen](https://guides.dimitec.ca/) laten per merk zien hoe.
1. Kies op de pagina **Live** eerst **Add camera** en dan **Scan network**.
2. Kies je camera in de lijst, vul gebruikersnaam en wachtwoord in en kies **Fetch streams**.
3. Neem het grootste beeld met **use as main** en een klein beeld met **use as sub**. Het kleine wordt gebruikt om beweging te herkennen en bespaart de pc veel werk.
4. Geef de camera een naam, kies hoe er wordt opgenomen en rond af met **Add camera**.
![add] Een camera toevoegen via het adres.
Staat hij niet in de lijst? Vul het adres in naast **Camera not listed?** en kies **Connect by IP**. Zonder ONVIF open je **Enter RTSP URL**: met het adres van de camera probeert **Find stream URL** de gebruikelijke adressen voor je. **Test connection** laat zien of het werkt.

## live | Live kijken
- Beweeg de muis over een beeld voor de knoppen: geluid, **High quality** of **Low quality**, **Save picture**, **Last 5 min** en **Full screen**.
- Zoom in op het beeld met + en −.
- **Layout** kiest vaste rasters of één grote camera met de rest ernaast. **Move on** toont vanzelf de volgende camera’s. {P}
- Draaibare camera’s hebben een knop **Move**: houd een pijl ingedrukt om te draaien, + en − om te zoomen. Laat je los, dan stopt de camera. Opgeslagen posities staan in de camera zelf.

## record | Kiezen wat wordt opgenomen
Open **Settings** naast de naam van de camera.
- **Record events** bewaart wat beweegt, met de seconden ervoor en erna. Nieuwe camera’s beginnen zo.
- **Record all the time** bewaart elke minuut en kost veel meer ruimte.
- **Record on a schedule** neemt alleen op tijdens de uren die je instelt. {P}
- **Do not record** toont alleen het livebeeld.
Bij opnemen van gebeurtenissen is **Any movement** de veilige keuze. **Only when people or vehicles are seen** bespaart ruimte, maar de herkenning mist weleens iets, en wat niet is opgenomen, vind je niet meer terug.
Te veel of te weinig beweging? Pas **Sensitivity to movement** aan. Hoeveel seconden ervoor en erna worden bewaard, staat onder **Settings**, **Movement**.

## space | Ruimte op de schijf
Onder **Settings**, **Where recordings go** kies je de map, hoeveel ruimte opnamen mogen gebruiken en hoeveel altijd vrij blijft. Na ongeveer tien minuten opnemen toont ProSight hoeveel dagen er passen.
- Is de ruimte vol, dan worden de oudste opnamen verwijderd. In plaats daarvan kun je **Stop recording** kiezen.
- Zonder abonnement blijven opnamen 3 dagen bewaard. Met abonnement kies je zelf hoelang, en kun je meerdere schijven en limieten per camera gebruiken. {P}
- Zou een wijziging opnamen verwijderen, dan zegt ProSight eerst hoeveel en wacht op je antwoord.
- Opnamen zijn gewone MP4-bestanden, standaard in de map Videos\ProSight. Ze zijn niet versleuteld: gebruik BitLocker als de pc gestolen kan worden.

## playback | Een opname vinden en bewaren
1. Open **Playback** en kies de dag en de camera. Met het abonnement spelen tot 4 camera’s samen af. {P}
2. Klik op de tijdlijn om ergens heen te gaan. Scrol om in te zoomen. Kleuren tonen beweging, personen, voertuigen en dieren.
3. Sleep over de tijdlijn om een stuk te selecteren, of gebruik **Set start** en **Set end**.
- **Protect** voorkomt dat de geselecteerde opnamen worden gewist om ruimte te maken.
- **Export clip** bewaart precies het gekozen stuk als één MP4-bestand. {P}
- **Download this file** bewaart het hele opnamebestand, en **Save picture** een stilstaand beeld.
- **Delete** verwijdert hele bestanden, dus iets meer dan je selectie. ProSight vraagt het eerst.
![playback] Afspelen met de tijdlijn.

## events | Gebeurtenissen en problemen
**Events** toont wat er bewoog, met een beeld. Zoek op camera, soort, regel, dag en tijd, en klik op een gebeurtenis om die af te spelen.
Onder **Problems** zie je 90 dagen lang wanneer een camera weg, afgedekt, weggedraaid of onscherp was, wanneer een schijf vol was en wanneer ProSight niet draaide. Je krijgt ook een melding als een probleem begint.
Meldingen bij beweging zet je aan onder **Settings**, **Movement**. {P}

## detect | Personen, voertuigen en dieren
Je pc zoekt ernaar als er iets beweegt. In de instellingen van de camera kies je waarnaar en **How sure it has to be**: een hoger getal betekent minder fouten, maar er wordt ook meer gemist.
- Onder **Settings**, **People, vehicles and animals** bepaal je hoeveel van de processor gebruikt mag worden. Opnemen gaat altijd voor.
- **More accurate** mist minder dat klein of ver weg is en kost ongeveer vier keer zoveel werk. ProSight meet eerst wat je pc aankan. {P}
- **Use the graphics chip** ontlast de processor. Er zijn niet meer camera’s door mogelijk. {P}
- **Also note what the camera notices itself** voegt de meldingen van de camera toe, als die ze via ONVIF aanbiedt.
Herkenning gaat weleens mis, vooral ’s nachts, bij regen en in drukte.

## rules | Beveiligingsregels {P}
Regels teken je in het beeld, in de instellingen van de camera onder **Security rules**.
1. Kies een soort naast **Draw:**.
2. Klik op de hoeken van het gebied op de grond, of op de twee uiteinden van een lijn, en dan op **Done**.
3. Geef de regel een naam en kies voor wie en wanneer die geldt. Rond af met **Save**.
- **Zone**: iemand komt binnen, gaat weg of is erin.
- **Line**: iemand steekt over, in één richting of beide.
- **Staying too long**: iemand blijft langer in het gebied dan de ingestelde seconden.
- **No parking zone**: een voertuig staat er langer dan de ingestelde minuten.
- **Too many people**: meer mensen tegelijk dan je toestaat.
![rules] Twee zones in een straat, waarvan één met dagen en uren.
Het gaat om waar de voeten of wielen zijn, dus teken gebieden op de grond. Regels melden wat een camera zag. Ze zijn geen alarmsysteem en weten niet wat is toegestaan.

## count | Personen tellen {P}
1. Kies in de instellingen van de camera onder **Security rules** voor **Counting line** en teken die over de hele breedte van de ingang.
2. Controleer welke kant ‘in’ is. **Swap in and out** draait het om.
3. Geef lijnen bij meerdere deuren dezelfde plaatsnaam, dan worden ze opgeteld.
4. De getallen staan op de pagina **Counting**, per dag, week en maand. **Save as CSV** exporteert ze.
![counting] De telpagina. De getallen zijn verzonnen.
- Hang de camera hoog naast of boven de deur, schuin naar beneden, met ruimte om mensen aan beide kanten van de lijn te zien.
- Het aantal binnen is een schatting en wordt in de loop van de dag minder precies. **Correct** zet het goed, en op het tijdstip dat je kiest begint het weer bij 0.
- Uren die niet volledig zijn bekeken, zijn gemarkeerd. Alleen getallen worden bewaard, geen beelden.

## network | Thuis op je telefoon kijken {P}
1. Kies onder **Settings**, **Viewing on the home network** eerst **Add an admin, to begin with**. Voeg daarna iedereen toe die mag kijken, elk met een naam en wachtwoord. Met **Look only** kan iemand niets wijzigen.
2. Vink **Let other devices at home look** aan. Vraagt Windows iets over de firewall, sta Node.js en mediamtx dan alleen toe op privénetwerken.
3. Typ het adres dat daar staat in de browser van de telefoon. Het begint met https:// en eindigt op :47827.
4. De eerste keer waarschuwt de browser, omdat het certificaat op je pc is gemaakt. Vergelijk de vingerafdruk met die in ProSight en ga alleen door als ze gelijk zijn.
![phone] Livebeeld in de browser van een telefoon.
Dit werkt alleen in je thuisnetwerk. Open er geen poort voor in je router.

## copy | Een tweede kopie {P}
Onder **Settings**, **Second copy** worden opnamen met gebeurtenissen en beschermde opnamen gekopieerd naar een andere schijf of een netwerkmap, voor het geval de pc wordt gestolen of de schijf stukgaat. Kies de map, hoeveel ruimte die mag gebruiken en wat er wordt gekopieerd.
Vraagt de netwerkmap om een wachtwoord, open hem dan één keer in Windows Verkenner en laat Windows het onthouden. De kopieën zijn niet versleuteld en blijven staan als je het origineel verwijdert.

## account | Account en abonnement
Om te kijken en op te nemen heb je geen account nodig. Heb je vóór 28 december 2026 een abonnement genomen in ProSight voor Android, dan werkt dat ook op de pc: open **Account** en log in met hetzelfde account. Een Android-abonnement vanaf die dag geldt alleen voor de telefoon. Je kunt Pro ook in het programma kopen, onder **Account**: per jaar, voor je pc en je Android-telefoon, of eenmalig betaald, alleen voor je pc. Je ziet de prijs in je eigen munteenheid, met eventuele belasting, voordat je betaalt. Log je op je telefoon in met Google, kies dan **Sign in with Google**.
- De pc moet minstens elke 14 dagen internet hebben om het abonnement te bevestigen.
- Als het stopt, blijft alles wat is opgenomen bestaan en kun je het afspelen en downloaden.

## update | Bijwerken en verwijderen
- Er zijn geen automatische updates. Installeer de nieuwe versie over de oude: ProSight rondt eerst zijn opnamen af, en camera’s, instellingen en opnamen blijven.
- Verwijder het in Windows via Instellingen, Apps. Opnamen en instellingen blijven op de schijf; verwijder ze zelf als je ze niet meer wilt. De instellingen staan in %LOCALAPPDATA%\EagleVision ProSight.

## help | Als iets niet werkt
### Het zoeken vindt mijn camera niet
Zet ONVIF aan in de camera en controleer of pc en camera in hetzelfde netwerk zitten. Gastnetwerken houden apparaten gescheiden. Gebruik anders **Connect by IP** of **Enter RTSP URL**.
### De camera weigert het wachtwoord
Het gaat om de gebruikersnaam en het wachtwoord van de camera zelf, vaak niet die van de app van de maker. Sommige camera’s blokkeren een tijdje na een paar foute pogingen: wacht een paar minuten.
### Het livebeeld hapert of blijft zwart
Kies **Low quality** voor die camera. Zendt hij H.265 uit, zet zijn kleine stream dan op H.264.
### Er zijn te veel gebeurtenissen
Verlaag **Sensitivity to movement**, zoek alleen naar personen en voertuigen, of teken een zone.
### Personen worden niet herkend
Controleer of **Look for them when something moves** is aangevinkt. Zegt **Settings** dat de Visual C++-runtime ontbreekt, installeer die dan via het Microsoft-adres dat er staat en start ProSight opnieuw.
### Er ontbreken opnamen
Kijk onder **Events**, **Problems**. Vaak stond de pc in slaapstand of was de camera niet bereikbaar.
### De telefoon kan de pagina niet openen
Telefoon en pc moeten in hetzelfde netwerk zitten, en de firewall moet Node.js toestaan op privénetwerken.
### Het abonnement wordt niet herkend
Log op de pc in met hetzelfde account als op de telefoon en kies dan **Check again** onder **Account**. Een Android-abonnement vanaf 28 december 2026 geldt alleen voor de telefoon.
### Het werkt nog steeds niet
Mail naar [support@dimitec.ca](mailto:support@dimitec.ca) met het model van de camera en wat je ziet. Het logboek is %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Er kunnen namen en adressen van je camera’s in staan, dus kijk het na voordat je het verstuurt.
