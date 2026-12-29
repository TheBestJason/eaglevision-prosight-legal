t: ProSight für Windows: Anleitung
d: ProSight auf dem PC installieren, RTSP- und ONVIF-Kameras hinzufügen, aufnehmen, Ereignisse finden, Sicherheitsregeln und Personenzählung einrichten und zu Hause vom Handy aus zusehen.
h1: ProSight für Windows: Anleitung
lede: Schritt für Schritt, von der Installation bis zur Personenzählung. Für Version 0.7.1 (Beta).
toc: Inhalt
plus: Plus
intro: Das Programm gibt es in 14 Sprachen, auch auf Deutsch; du wählst die Sprache unter **Settings**. Schaltflächen und Einstellungen stehen hier fett, mit den Namen aus dem Programm. Die Bilder zeigen die englische Fassung. Was mit {P} markiert ist, gehört zu Pro.
back: Über ProSight für Windows

## install | Installieren und starten
1. Lade das Installationsprogramm von der Seite [ProSight für Windows](../) und öffne es. Windows warnt vor einem unbekannten Herausgeber, weil die Beta noch nicht signiert ist. Auf der Seite steht, was dann zu tun ist und wann du besser wartest.
2. Folge dem Installationsprogramm. Administratorrechte sind nicht nötig, es installiert nur für dein Windows-Konto.
3. ProSight öffnet sich in einem eigenen Fenster und zeigt ein Symbol neben der Uhr.
- Das Schließen des Fensters beendet die Aufnahme nicht. Klicke dazu mit der rechten Maustaste auf das Symbol und wähle **Quit and stop recording**.
- Soll nach jedem Neustart aufgenommen werden, setze unter **Settings** das Häkchen bei **Start with Windows and record in the background**. Es beginnt, sobald du dich bei Windows angemeldet hast.
- Ein PC im Energiesparmodus nimmt nichts auf. Stelle ihn in den Energieeinstellungen von Windows bei Netzbetrieb auf „Nie“. Der Bildschirm darf ausgehen.

## add | Kamera hinzufügen
Halte Benutzernamen und Passwort der Kamera bereit. Bei vielen Kameras muss RTSP oder ONVIF erst in der App des Herstellers oder auf der Seite der Kamera eingeschaltet werden. Wie das geht, zeigen die [Kamera-Anleitungen](https://guides.dimitec.ca/) nach Marke.
1. Wähle auf der Seite **Live** erst **Add camera**, dann **Scan network**.
2. Wähle deine Kamera in der Liste, gib Benutzernamen und Passwort ein und wähle **Fetch streams**.
3. Nimm das größte Bild mit **use as main** und ein kleines mit **use as sub**. Am kleinen wird Bewegung erkannt; das erspart dem PC viel Arbeit.
4. Gib der Kamera einen Namen, wähle die Art der Aufnahme und schließe mit **Add camera** ab.
![add] Eine Kamera über ihre Adresse hinzufügen.
Sie steht nicht in der Liste? Gib ihre Adresse neben **Camera not listed?** ein und wähle **Connect by IP**. Ohne ONVIF öffne **Enter RTSP URL**: Mit der Adresse der Kamera probiert **Find stream URL** die üblichen Adressen für dich durch. **Test connection** zeigt, ob es klappt.

## live | Live ansehen
- Bewege die Maus über ein Bild, um seine Schaltflächen zu sehen: Ton, **High quality** oder **Low quality**, **Save picture**, **Last 5 min** und **Full screen**.
- Mit + und − vergrößerst du das Bild.
- **Layout** wählt feste Raster oder eine große Kamera mit den übrigen daneben. **Move on** zeigt von selbst die nächsten Kameras. {P}
- Drehbare Kameras haben die Schaltfläche **Move**: Halte einen Pfeil gedrückt zum Drehen, + und − zum Zoomen. Beim Loslassen bleibt die Kamera stehen. Gespeicherte Positionen liegen in der Kamera selbst.

## record | Festlegen, was aufgenommen wird
Öffne **Settings** neben dem Namen der Kamera.
- **Record events** behält, was sich bewegt, mit den Sekunden davor und danach. So beginnt jede neue Kamera.
- **Record all the time** behält jede Minute und braucht viel mehr Platz.
- **Record on a schedule** nimmt nur zu den Zeiten auf, die du einstellst. {P}
- **Do not record** zeigt nur das Live-Bild.
Bei Aufnahme nach Ereignissen ist **Any movement** die sichere Wahl. **Only when people or vehicles are seen** spart Platz, aber die Erkennung übersieht manches, und was nicht aufgenommen wurde, ist nicht mehr zu finden.
Zu viel oder zu wenig Bewegung? Ändere **Sensitivity to movement**. Wie viele Sekunden davor und danach bleiben, steht unter **Settings**, **Movement**.

## space | Platz auf der Festplatte
Unter **Settings**, **Where recordings go** wählst du den Ordner, wie viel Platz Aufnahmen belegen dürfen und wie viel immer frei bleibt. Nach etwa zehn Minuten Aufnahme zeigt ProSight, wie viele Tage passen.
- Ist der Platz voll, werden die ältesten Aufnahmen gelöscht. Stattdessen kannst du **Stop recording** wählen.
- Ohne Abo bleiben Aufnahmen 3 Tage. Mit Abo bestimmst du die Dauer selbst und kannst mehrere Festplatten und Grenzen für einzelne Kameras nutzen. {P}
- Würde eine Änderung Aufnahmen löschen, sagt ProSight vorher, wie viele, und wartet auf deine Antwort.
- Aufnahmen sind normale MP4-Dateien, zunächst im Ordner Videos\ProSight. Sie sind nicht verschlüsselt: Nutze BitLocker, wenn der PC gestohlen werden könnte.

## playback | Aufnahme finden und sichern
1. Öffne **Playback** und wähle Tag und Kamera. Mit dem Abo laufen bis zu 4 Kameras zusammen. {P}
2. Klicke auf die Zeitleiste, um dorthin zu springen. Mit dem Mausrad vergrößerst du sie. Farben zeigen Bewegung, Personen, Fahrzeuge und Tiere.
3. Ziehe über die Zeitleiste, um einen Abschnitt zu markieren, oder nutze **Set start** und **Set end**.
- **Protect** bewahrt die markierten Aufnahmen davor, für neue gelöscht zu werden.
- **Export clip** sichert genau den markierten Abschnitt als eine MP4-Datei. {P}
- **Download this file** sichert die ganze Aufnahmedatei, **Save picture** ein einzelnes Bild.
- **Delete** löscht ganze Dateien, also etwas mehr als markiert. ProSight fragt vorher.
![playback] Wiedergabe mit Zeitleiste.

## events | Ereignisse und Störungen
**Events** listet auf, was sich bewegt hat, mit Bild. Suche nach Kamera, Art, Regel, Tag und Uhrzeit, und klicke auf ein Ereignis, um es abzuspielen.
Unter **Problems** siehst du 90 Tage lang, wann eine Kamera weg, verdeckt, verdreht oder unscharf war, wann eine Festplatte voll war und wann ProSight nicht lief. Beginnt eine Störung, bekommst du auch eine Benachrichtigung.
Hinweise bei Bewegung schaltest du unter **Settings**, **Movement** ein. {P}

## detect | Personen, Fahrzeuge und Tiere
Dein PC sucht nach ihnen, wenn sich etwas bewegt. In den Einstellungen der Kamera legst du fest, wonach, und **How sure it has to be**: Ein höherer Wert heißt weniger Fehler, aber auch mehr Übersehenes.
- Unter **Settings**, **People, vehicles and animals** bestimmst du, wie viel Prozessorleistung dafür genutzt werden darf. Die Aufnahme geht immer vor.
- **More accurate** übersieht weniger Kleines und Entferntes und macht etwa viermal so viel Arbeit. ProSight misst vorher, was dein PC schafft. {P}
- **Use the graphics chip** entlastet den Prozessor. Mehr Kameras werden dadurch nicht möglich. {P}
- **Also note what the camera notices itself** übernimmt auch die Meldungen der Kamera, wenn sie welche über ONVIF anbietet.
Die Erkennung macht Fehler, vor allem nachts, bei Regen und in Menschenmengen.

## rules | Sicherheitsregeln {P}
Regeln zeichnest du ins Bild, in den Einstellungen der Kamera unter **Security rules**.
1. Wähle eine Art neben **Draw:**.
2. Klicke auf die Ecken der Fläche am Boden oder auf die beiden Enden einer Linie, dann auf **Done**.
3. Gib ihr einen Namen und wähle, für wen und wann sie gilt. Schließe mit **Save** ab.
- **Zone**: Jemand betritt oder verlässt sie oder ist darin.
- **Line**: Jemand überquert sie, in eine Richtung oder in beide.
- **Staying too long**: Jemand bleibt länger als die eingestellten Sekunden in der Fläche.
- **No parking zone**: Ein Fahrzeug steht dort länger als die eingestellten Minuten.
- **Too many people**: Mehr Personen zugleich, als du erlaubst.
![rules] Zwei Zonen an einer Straße, eine davon mit Tagen und Uhrzeiten.
Es zählt, wo Füße oder Räder stehen; zeichne Flächen also auf den Boden. Regeln melden, was eine Kamera gesehen hat. Sie sind keine Alarmanlage und wissen nicht, was erlaubt ist.

## count | Personen zählen {P}
1. Wähle in den Einstellungen der Kamera unter **Security rules** die Art **Counting line** und zeichne sie quer über den ganzen Eingang.
2. Prüfe, welche Seite „hinein“ ist. **Swap in and out** dreht sie um.
3. Gib Linien an mehreren Türen denselben Ortsnamen, dann werden sie zusammengezählt.
4. Die Zahlen stehen auf der Seite **Counting**, nach Tag, Woche und Monat. **Save as CSV** exportiert sie.
![counting] Die Zählseite. Die Zahlen sind erfunden.
- Montiere die Kamera hoch neben oder über der Tür, schräg nach unten, mit Sicht auf beide Seiten der Linie.
- Die Zahl der Personen im Raum ist eine Schätzung und wird im Lauf des Tages ungenauer. **Correct** stellt sie richtig, und zur gewählten Uhrzeit beginnt sie wieder bei 0.
- Stunden, die nicht durchgehend beobachtet wurden, sind markiert. Gespeichert werden nur Zahlen, keine Bilder.

## network | Zu Hause vom Handy aus zusehen {P}
1. Wähle unter **Settings**, **Viewing on the home network** erst **Add an admin, to begin with**. Füge dann alle hinzu, die zusehen dürfen, jeweils mit Name und Passwort. Wer **Look only** hat, kann nichts ändern.
2. Setze das Häkchen bei **Let other devices at home look**. Fragt Windows wegen der Firewall, erlaube Node.js und mediamtx nur in privaten Netzwerken.
3. Gib die dort angezeigte Adresse in den Browser des Handys ein. Sie beginnt mit https:// und endet auf :47827.
4. Beim ersten Mal warnt der Browser, weil das Zertifikat auf deinem PC erstellt wurde. Vergleiche den Fingerabdruck mit dem in ProSight und fahre nur fort, wenn beide gleich sind.
![phone] Live-Bild im Browser eines Handys.
Das funktioniert nur in deinem Heimnetz. Öffne dafür keinen Port in deinem Router.

## copy | Eine zweite Kopie {P}
Unter **Settings**, **Second copy** werden Aufnahmen mit Ereignissen und geschützte Aufnahmen auf eine andere Festplatte oder in einen Netzwerkordner kopiert, falls der PC gestohlen wird oder seine Festplatte ausfällt. Wähle den Ordner, wie viel Platz er haben darf und was kopiert wird.
Braucht der Netzwerkordner ein Passwort, öffne ihn einmal im Windows-Explorer und lass Windows es speichern. Die Kopien sind nicht verschlüsselt und bleiben, wenn du das Original löschst.

## account | Konto und Abo
Zum Ansehen und Aufnehmen brauchst du kein Konto. Wenn du in ProSight für Android vor dem 28. Dezember 2026 ein Abo abgeschlossen hast, gilt es auch am PC: Öffne **Account** und melde dich mit demselben Konto an. Ein Android-Abo ab diesem Tag gilt nur für das Handy. Du kannst Pro auch im Programm unter **Account** kaufen: jährlich, für deinen PC und dein Android-Handy, oder einmalig bezahlt, nur für deinen PC. Vor dem Bezahlen siehst du den Preis in deiner Währung, mit allen Steuern. Wenn du dich am Handy mit Google anmeldest, wähle **Sign in with Google**.
- Der PC muss mindestens alle 14 Tage ins Internet, um das Abo zu bestätigen.
- Wenn es endet, bleibt alles Aufgenommene da und kann abgespielt und heruntergeladen werden.

## update | Aktualisieren und entfernen
- Automatische Updates gibt es nicht. Installiere die neue Version über die alte: ProSight schließt erst seine Aufnahmen ab, und Kameras, Einstellungen und Aufnahmen bleiben.
- Entfernen kannst du es in Windows unter Einstellungen, Apps. Aufnahmen und Einstellungen bleiben auf der Festplatte; lösche sie selbst, wenn du sie nicht mehr willst. Die Einstellungen liegen in %LOCALAPPDATA%\EagleVision ProSight.

## help | Wenn etwas nicht klappt
### Die Suche findet meine Kamera nicht
Schalte ONVIF in der Kamera ein und prüfe, ob PC und Kamera im selben Netzwerk sind. Gastnetze trennen Geräte voneinander. Sonst nimm **Connect by IP** oder **Enter RTSP URL**.
### Die Kamera lehnt das Passwort ab
Gemeint sind Benutzername und Passwort der Kamera selbst, oft nicht die der Hersteller-App. Manche Kameras sperren nach mehreren falschen Versuchen eine Weile: Warte einige Minuten.
### Das Live-Bild ruckelt oder bleibt schwarz
Wähle für diese Kamera **Low quality**. Sendet sie H.265, stelle ihren kleinen Stream auf H.264.
### Es gibt zu viele Ereignisse
Verringere **Sensitivity to movement**, achte nur auf Personen und Fahrzeuge oder zeichne eine Zone.
### Personen werden nicht erkannt
Prüfe, ob das Häkchen bei **Look for them when something moves** gesetzt ist. Meldet **Settings**, dass die Visual-C++-Laufzeit fehlt, installiere sie von der dort genannten Microsoft-Adresse und starte ProSight neu.
### Aufnahmen fehlen
Sieh unter **Events**, **Problems** nach. Oft war der PC im Energiesparmodus oder die Kamera nicht erreichbar.
### Das Handy kann die Seite nicht öffnen
Handy und PC müssen im selben Netzwerk sein, und die Firewall muss Node.js in privaten Netzwerken erlauben.
### Das Abo wird nicht erkannt
Melde dich am PC mit demselben Konto an wie auf dem Handy und wähle dann **Check again** unter **Account**. Ein Android-Abo ab dem 28. Dezember 2026 gilt nur für das Handy.
### Es klappt immer noch nicht
Schreib an [support@dimitec.ca](mailto:support@dimitec.ca), mit dem Modell der Kamera und dem, was du siehst. Das Protokoll ist %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Es kann Namen und Adressen deiner Kameras enthalten, also sieh es durch, bevor du es schickst.
