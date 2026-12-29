t: ProSight per Windows: manuale d’uso
d: Come installare ProSight sul PC, aggiungere telecamere RTSP e ONVIF, registrare, trovare gli eventi, impostare regole di sicurezza e conteggio, e guardare dal telefono in casa.
h1: ProSight per Windows: manuale d’uso
lede: Dall’installazione al conteggio delle persone, passo dopo passo. Per la versione 0.7.1 (beta).
toc: Indice
plus: Plus
intro: Il programma è in 14 lingue, anche in italiano; la lingua si sceglie in **Settings**. Pulsanti e impostazioni sono riportati qui in grassetto, con il nome che hanno nel programma. Le immagini mostrano la versione inglese. Ciò che è segnato con {P} richiede Pro.
back: Informazioni su ProSight per Windows

## install | Installare e avviare
1. Scarica il programma di installazione dalla pagina [ProSight per Windows](../) e aprilo. Windows segnala un editore sconosciuto, perché la beta non è ancora firmata. Quella pagina spiega che cosa fare e quando conviene aspettare.
2. Segui l’installazione. Non serve essere amministratore: si installa solo per il tuo utente di Windows.
3. ProSight si apre in una finestra propria, con un’icona accanto all’orologio.
- Chiudere la finestra non ferma la registrazione. Per fermarla, fai clic destro sull’icona e scegli **Quit and stop recording**.
- Per registrare dopo ogni riavvio, apri **Settings** e spunta **Start with Windows and record in the background**. Comincia dopo il tuo accesso a Windows.
- Un PC in sospensione non registra nulla. Nelle opzioni di alimentazione di Windows imposta la sospensione su “Mai” con la corrente collegata. Lo schermo può spegnersi.

## add | Aggiungere una telecamera
Tieni pronti nome utente e password della telecamera. In molti modelli bisogna prima attivare RTSP o ONVIF nell’app del produttore o nella pagina della telecamera. Le [guide alle telecamere](https://guides.dimitec.ca/) spiegano come fare, marca per marca.
1. Nella pagina **Live** scegli **Add camera**, poi **Scan network**.
2. Scegli la telecamera nell’elenco, inserisci nome utente e password e scegli **Fetch streams**.
3. Prendi l’immagine più grande con **use as main** e una piccola con **use as sub**. Quella piccola serve a rilevare i movimenti e risparmia molto lavoro al PC.
4. Dai un nome alla telecamera, scegli come registrare e concludi con **Add camera**.
![add] Aggiungere una telecamera dal suo indirizzo.
Non è nell’elenco? Scrivi il suo indirizzo accanto a **Camera not listed?** e scegli **Connect by IP**. Senza ONVIF apri **Enter RTSP URL**: con l’indirizzo della telecamera, **Find stream URL** prova per te gli indirizzi abituali. **Test connection** mostra se funziona.

## live | Guardare in diretta
- Passa il mouse su un’immagine per vedere i pulsanti: audio, **High quality** o **Low quality**, **Save picture**, **Last 5 min** e **Full screen**.
- Ingrandisci l’immagine con + e −.
- **Layout** sceglie griglie fisse o una telecamera grande con le altre accanto. **Move on** passa da solo alle telecamere successive. {P}
- Le telecamere motorizzate hanno il pulsante **Move**: tieni premuta una freccia per girare, + e − per lo zoom. Al rilascio la telecamera si ferma. Le posizioni salvate restano nella telecamera stessa.

## record | Scegliere che cosa registrare
Apri **Settings** accanto al nome della telecamera.
- **Record events** conserva ciò che si muove, con i secondi prima e dopo. Le nuove telecamere partono così.
- **Record all the time** conserva ogni minuto e occupa molto più spazio.
- **Record on a schedule** registra solo negli orari che imposti. {P}
- **Do not record** mostra solo la diretta.
Quando si registrano gli eventi, **Any movement** è la scelta sicura. **Only when people or vehicles are seen** risparmia spazio, ma al riconoscimento sfugge qualcosa, e ciò che non è stato registrato non si può ritrovare.
Troppi movimenti o troppo pochi? Cambia **Sensitivity to movement**. I secondi conservati prima e dopo si trovano in **Settings**, **Movement**.

## space | Spazio sul disco
In **Settings**, **Where recordings go** scegli la cartella, quanto spazio possono usare le registrazioni e quanto resta sempre libero. Dopo una decina di minuti di registrazione ProSight mostra quanti giorni ci stanno.
- Quando lo spazio è pieno, vengono eliminate le registrazioni più vecchie. In alternativa puoi scegliere **Stop recording**.
- Senza abbonamento le registrazioni restano 3 giorni. Con l’abbonamento scegli tu quanto, e puoi usare più dischi e limiti per singola telecamera. {P}
- Se una modifica eliminasse delle registrazioni, ProSight dice prima quante e aspetta la tua risposta.
- Le registrazioni sono normali file MP4, all’inizio nella cartella Videos\ProSight. Non sono cifrate: usa BitLocker se il PC può essere rubato.

## playback | Trovare e salvare una registrazione
1. Apri **Playback** e scegli il giorno e la telecamera. Con l’abbonamento si riproducono insieme fino a 4 telecamere. {P}
2. Fai clic sulla linea del tempo per andare a un momento. Usa la rotellina per ingrandirla. I colori indicano movimento, persone, veicoli e animali.
3. Trascina sulla linea del tempo per selezionare un tratto, oppure usa **Set start** e **Set end**.
- **Protect** evita che le registrazioni selezionate vengano eliminate per fare spazio.
- **Export clip** salva esattamente il tratto scelto in un file MP4. {P}
- **Download this file** salva l’intero file, e **Save picture** un fermo immagine.
- **Delete** elimina file interi, quindi un po’ più della selezione. ProSight chiede prima conferma.
![playback] La riproduzione con la linea del tempo.

## events | Eventi e problemi
**Events** elenca ciò che si è mosso, con un’immagine. Cerca per telecamera, tipo, regola, giorno e ora, e fai clic su un evento per riprodurlo.
In **Problems** vedi per 90 giorni quando una telecamera era assente, coperta, girata o sfocata, quando un disco era pieno e quando ProSight non era in funzione. Ricevi anche un avviso quando inizia un problema.
Gli avvisi di movimento si attivano in **Settings**, **Movement**. {P}

## detect | Persone, veicoli e animali
Il PC li cerca quando qualcosa si muove. Nelle impostazioni della telecamera scegli che cosa cercare e **How sure it has to be**: un numero più alto vuol dire meno errori, ma anche più cose che sfuggono.
- In **Settings**, **People, vehicles and animals** stabilisci quanto processore può usare. La registrazione viene sempre prima.
- **More accurate** si lascia sfuggire meno cose piccole o lontane e richiede circa quattro volte il lavoro. ProSight misura prima che cosa può fare il tuo PC. {P}
- **Use the graphics chip** alleggerisce il processore. Non permette di avere più telecamere. {P}
- **Also note what the camera notices itself** aggiunge gli avvisi della telecamera, se li offre via ONVIF.
Il riconoscimento sbaglia, soprattutto di notte, con la pioggia e nella folla.

## rules | Regole di sicurezza {P}
Le regole si disegnano sull’immagine, nelle impostazioni della telecamera, in **Security rules**.
1. Scegli un tipo accanto a **Draw:**.
2. Fai clic sugli angoli dell’area a terra, o sui due estremi di una linea, poi su **Done**.
3. Dalle un nome e scegli per chi e quando vale. Concludi con **Save**.
- **Zone**: qualcuno entra, esce o è dentro.
- **Line**: qualcuno la attraversa, in una direzione o in entrambe.
- **Staying too long**: qualcuno resta nell’area più a lungo dei secondi impostati.
- **No parking zone**: un veicolo vi resta più a lungo dei minuti impostati.
- **Too many people**: più persone insieme di quante ne ammetti.
![rules] Due zone su una strada, una delle quali con giorni e orari.
Conta dove si trovano i piedi o le ruote, quindi disegna le aree a terra. Le regole riferiscono ciò che una telecamera ha visto. Non sono un sistema d’allarme e non sanno che cosa è permesso.

## count | Contare le persone {P}
1. Nelle impostazioni della telecamera, in **Security rules**, scegli **Counting line** e tracciala attraverso tutta l’entrata.
2. Controlla quale lato è “dentro”. **Swap in and out** lo inverte.
3. Dai lo stesso nome di luogo alle linee di più porte e verranno sommate.
4. I numeri sono nella pagina **Counting**, per giorno, settimana e mese. **Save as CSV** li esporta.
![counting] La pagina del conteggio. I numeri sono inventati.
- Monta la telecamera in alto, accanto o sopra la porta, inclinata verso il basso, con spazio per vedere le persone da entrambi i lati della linea.
- Il numero di persone all’interno è una stima e diventa meno preciso nel corso della giornata. **Correct** lo corregge, e riparte da 0 all’ora che scegli.
- Le ore non osservate per intero sono segnalate. Si conservano solo numeri, nessuna immagine.

## network | Guardare dal telefono in casa {P}
1. In **Settings**, **Viewing on the home network** scegli **Add an admin, to begin with**. Poi aggiungi chi può guardare, ognuno con nome e password. Con **Look only** non si può cambiare nulla.
2. Spunta **Let other devices at home look**. Se Windows chiede del firewall, consenti Node.js e mediamtx solo sulle reti private.
3. Scrivi l’indirizzo mostrato lì nel browser del telefono. Inizia con https:// e finisce con :47827.
4. La prima volta il browser avvisa, perché il certificato è stato creato sul tuo PC. Confronta l’impronta con quella in ProSight e prosegui solo se sono uguali.
![phone] La vista in diretta nel browser di un telefono.
Funziona solo nella rete di casa. Non aprire una porta nel router per questo.

## copy | Una seconda copia {P}
In **Settings**, **Second copy**, le registrazioni con eventi e quelle protette vengono copiate su un altro disco o in una cartella di rete, nel caso in cui il PC venga rubato o il suo disco si guasti. Scegli la cartella, quanto spazio può usare e che cosa copiare.
Se la cartella di rete chiede una password, aprila una volta in Esplora file e lascia che Windows la ricordi. Le copie non sono cifrate e restano quando elimini l’originale.

## account | Account e abbonamento
Per guardare e registrare non serve un account. Se ti sei abbonato in ProSight per Android prima del 28 dicembre 2026, quell’abbonamento funziona anche sul PC: apri **Account** e accedi con lo stesso account. Un abbonamento Android acquistato da quel giorno in poi vale solo per il telefono. Puoi anche acquistare Pro nel programma, in **Account**: all’anno, per il tuo PC e il tuo telefono Android, oppure con un pagamento unico, solo per il tuo PC. Vedi il prezzo nella tua valuta, con le eventuali tasse, prima di pagare. Se sul telefono accedi con Google, scegli **Sign in with Google**.
- Il PC deve collegarsi a internet almeno ogni 14 giorni per confermare l’abbonamento.
- Quando finisce, tutto ciò che è stato registrato resta e si può riprodurre e scaricare.

## update | Aggiornare e disinstallare
- Non ci sono aggiornamenti automatici. Installa la nuova versione sopra la vecchia: ProSight conclude prima le registrazioni, e telecamere, impostazioni e registrazioni restano.
- Rimuovilo in Windows da Impostazioni, App. Registrazioni e impostazioni restano sul disco; eliminale tu se non le vuoi più. Le impostazioni sono in %LOCALAPPDATA%\EagleVision ProSight.

## help | Quando qualcosa non funziona
### La ricerca non trova la mia telecamera
Attiva ONVIF nella telecamera e controlla che PC e telecamera siano sulla stessa rete. Le reti ospiti isolano i dispositivi. Altrimenti usa **Connect by IP** o **Enter RTSP URL**.
### La telecamera rifiuta la password
Servono nome utente e password della telecamera stessa, spesso diversi da quelli dell’app del produttore. Alcune telecamere si bloccano per un po’ dopo vari tentativi sbagliati: aspetta qualche minuto.
### L’immagine in diretta va a scatti o resta nera
Scegli **Low quality** per quella telecamera. Se trasmette in H.265, imposta il suo flusso piccolo su H.264.
### Ci sono troppi eventi
Abbassa **Sensitivity to movement**, cerca solo persone e veicoli, oppure disegna una zona.
### Le persone non vengono riconosciute
Controlla che **Look for them when something moves** sia spuntato. Se **Settings** dice che manca il componente Visual C++, installalo dall’indirizzo Microsoft indicato e riavvia ProSight.
### Mancano registrazioni
Guarda in **Events**, **Problems**. Spesso il PC era in sospensione o la telecamera non era raggiungibile.
### Il telefono non apre la pagina
Telefono e PC devono essere sulla stessa rete, e il firewall deve consentire Node.js sulle reti private.
### L’abbonamento non viene riconosciuto
Accedi sul PC con lo stesso account del telefono, poi scegli **Check again** in **Account**. Un abbonamento Android acquistato dal 28 dicembre 2026 in poi vale solo per il telefono.
### Non funziona ancora
Scrivi a [support@dimitec.ca](mailto:support@dimitec.ca) indicando il modello della telecamera e che cosa vedi. Il registro è %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Può contenere nomi e indirizzi delle tue telecamere, quindi controllalo prima di inviarlo.
