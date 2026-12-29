t: ProSight pour Windows : mode d’emploi
d: Installer ProSight sur un PC, ajouter des caméras RTSP et ONVIF, enregistrer, retrouver les événements, régler la sécurité et le comptage, et regarder depuis le téléphone à la maison.
h1: ProSight pour Windows : mode d’emploi
lede: De l’installation au comptage de personnes, étape par étape. Pour la version 0.7.1 (bêta).
toc: Sommaire
plus: Plus
intro: Le logiciel existe en 14 langues, dont le français ; la langue se choisit dans **Settings**. Les boutons et réglages sont écrits ici en gras, avec leur nom dans le logiciel. Les images montrent la version anglaise. Ce qui porte la mention {P} fait partie de Pro.
back: À propos de ProSight pour Windows

## install | Installer et démarrer
1. Téléchargez le programme d’installation depuis la page [ProSight pour Windows](../) et ouvrez-le. Windows signale un éditeur inconnu, car la bêta n’est pas encore signée. Cette page explique quoi faire, et quand il vaut mieux attendre.
2. Suivez les étapes. Aucun droit d’administrateur n’est nécessaire : l’installation ne concerne que votre compte Windows.
3. ProSight s’ouvre dans sa propre fenêtre, avec une icône près de l’horloge.
- Fermer la fenêtre n’arrête pas l’enregistrement. Pour l’arrêter, faites un clic droit sur l’icône et choisissez **Quit and stop recording**.
- Pour enregistrer après chaque redémarrage, ouvrez **Settings** et cochez **Start with Windows and record in the background**. L’enregistrement commence une fois votre session Windows ouverte.
- Un PC en veille n’enregistre rien. Dans les options d’alimentation de Windows, réglez la veille sur « Jamais » sur secteur. L’écran peut s’éteindre.

## add | Ajouter une caméra
Munissez-vous du nom d’utilisateur et du mot de passe de la caméra. Sur beaucoup de modèles, il faut d’abord activer RTSP ou ONVIF dans l’appli du fabricant ou sur la page de la caméra. Les [guides par marque](https://guides.dimitec.ca/) montrent comment faire.
1. Sur la page **Live**, choisissez **Add camera**, puis **Scan network**.
2. Choisissez votre caméra dans la liste, saisissez son nom d’utilisateur et son mot de passe, puis choisissez **Fetch streams**.
3. Prenez la plus grande image avec **use as main** et une petite avec **use as sub**. La petite sert à détecter les mouvements et épargne beaucoup de travail au PC.
4. Donnez un nom à la caméra, choisissez le mode d’enregistrement et terminez avec **Add camera**.
![add] Ajout d’une caméra par son adresse.
Elle n’est pas dans la liste ? Saisissez son adresse à côté de **Camera not listed?** et choisissez **Connect by IP**. Sans ONVIF, ouvrez **Enter RTSP URL** : à partir de l’adresse de la caméra, **Find stream URL** essaie pour vous les adresses habituelles. **Test connection** indique si cela fonctionne.

## live | Regarder en direct
- Passez la souris sur une image pour voir ses boutons : son, **High quality** ou **Low quality**, **Save picture**, **Last 5 min** et **Full screen**.
- Agrandissez l’image avec + et −.
- **Layout** propose des grilles fixes ou une grande caméra avec les autres à côté. **Move on** passe toute seule aux caméras suivantes. {P}
- Les caméras orientables ont un bouton **Move** : maintenez une flèche pour tourner, + et − pour zoomer. La caméra s’arrête quand vous relâchez. Les positions enregistrées sont gardées dans la caméra elle-même.

## record | Choisir ce qui est enregistré
Ouvrez **Settings** à côté du nom de la caméra.
- **Record events** garde ce qui bouge, avec les secondes qui précèdent et qui suivent. Les nouvelles caméras commencent ainsi.
- **Record all the time** garde chaque minute et prend beaucoup plus de place.
- **Record on a schedule** n’enregistre qu’aux heures que vous fixez. {P}
- **Do not record** ne montre que le direct.
Pour l’enregistrement des événements, **Any movement** est le choix sûr. **Only when people or vehicles are seen** économise de la place, mais la détection manque des choses, et ce qui n’a pas été enregistré ne se retrouve pas.
Trop ou trop peu de mouvements ? Changez **Sensitivity to movement**. Le nombre de secondes gardées avant et après se règle sous **Settings**, **Movement**.

## space | Place sur le disque
Sous **Settings**, **Where recordings go**, choisissez le dossier, la place que les enregistrements peuvent prendre et celle qui reste toujours libre. Après une dizaine de minutes d’enregistrement, ProSight indique combien de jours tiennent.
- Quand la place est pleine, les enregistrements les plus anciens sont supprimés. Vous pouvez choisir **Stop recording** à la place.
- Sans abonnement, les enregistrements sont gardés 3 jours. Avec lui, vous choisissez la durée et pouvez utiliser plusieurs disques et des limites par caméra. {P}
- Si un changement devait supprimer des enregistrements, ProSight dit d’abord combien et attend votre réponse.
- Les enregistrements sont des fichiers MP4 ordinaires, par défaut dans le dossier Videos\ProSight. Ils ne sont pas chiffrés : utilisez BitLocker si le PC risque d’être volé.

## playback | Retrouver et garder un enregistrement
1. Ouvrez **Playback** et choisissez le jour et la caméra. Avec l’abonnement, jusqu’à 4 caméras se lisent ensemble. {P}
2. Cliquez sur la frise pour aller à un moment. Faites défiler pour agrandir. Les couleurs indiquent mouvements, personnes, véhicules et animaux.
3. Faites glisser sur la frise pour sélectionner un passage, ou utilisez **Set start** et **Set end**.
- **Protect** empêche que les enregistrements sélectionnés soient effacés pour faire de la place.
- **Export clip** enregistre exactement le passage choisi dans un fichier MP4. {P}
- **Download this file** enregistre le fichier entier, et **Save picture** une image fixe.
- **Delete** supprime des fichiers entiers, donc un peu plus que la sélection. ProSight demande d’abord.
![playback] Lecture avec la frise chronologique.

## events | Événements et problèmes
**Events** liste ce qui a bougé, avec une image. Cherchez par caméra, type, règle, jour et heure, et cliquez sur un événement pour le lire.
Sous **Problems**, vous voyez pendant 90 jours quand une caméra était absente, masquée, détournée ou floue, quand un disque était plein et quand ProSight ne tournait pas. Vous êtes aussi averti quand un problème commence.
Les avis de mouvement s’activent sous **Settings**, **Movement**. {P}

## detect | Personnes, véhicules et animaux
Votre PC les cherche quand quelque chose bouge. Dans les réglages de la caméra, choisissez quoi chercher et **How sure it has to be** : plus la valeur est haute, moins il y a d’erreurs, mais plus il manque de choses.
- Sous **Settings**, **People, vehicles and animals**, fixez la part du processeur qui peut être utilisée. L’enregistrement passe toujours d’abord.
- **More accurate** manque moins ce qui est petit ou loin, et demande environ quatre fois plus de travail. ProSight mesure d’abord ce que votre PC peut faire. {P}
- **Use the graphics chip** soulage le processeur. Cela ne permet pas davantage de caméras. {P}
- **Also note what the camera notices itself** ajoute les alertes de la caméra, si elle en propose en ONVIF.
La détection se trompe parfois, surtout la nuit, sous la pluie et dans la foule.

## rules | Règles de sécurité {P}
Les règles se dessinent sur l’image, dans les réglages de la caméra, sous **Security rules**.
1. Choisissez un type à côté de **Draw:**.
2. Cliquez sur les coins de la zone au sol, ou sur les deux bouts d’une ligne, puis sur **Done**.
3. Donnez-lui un nom, choisissez qui elle concerne et quand elle s’applique. Terminez avec **Save**.
- **Zone** : quelqu’un entre, sort ou se trouve dedans.
- **Line** : quelqu’un la franchit, dans un sens ou dans les deux.
- **Staying too long** : quelqu’un reste dans la zone plus longtemps que les secondes fixées.
- **No parking zone** : un véhicule y reste plus longtemps que les minutes fixées.
- **Too many people** : plus de personnes à la fois que vous n’en acceptez.
![rules] Deux zones dans une rue, dont une avec des jours et des heures.
Ce qui compte, c’est l’endroit où sont les pieds ou les roues : dessinez donc les zones au sol. Les règles disent ce qu’une caméra a vu. Ce n’est pas un système d’alarme, et elles ne savent pas ce qui est permis.

## count | Compter les personnes {P}
1. Dans les réglages de la caméra, sous **Security rules**, choisissez **Counting line** et tracez-la en travers de toute l’entrée.
2. Vérifiez quel côté est l’entrée. **Swap in and out** inverse le sens.
3. Donnez le même nom de lieu aux lignes de plusieurs portes : elles sont additionnées.
4. Les nombres sont sur la page **Counting**, par jour, semaine et mois. **Save as CSV** les exporte.
![counting] La page de comptage. Les nombres sont inventés.
- Placez la caméra en hauteur, à côté ou au-dessus de la porte, inclinée vers le bas, avec de la place pour voir les gens des deux côtés de la ligne.
- Le nombre de personnes à l’intérieur est une estimation qui dérive au fil de la journée. **Correct** le rectifie, et il repart de 0 à l’heure que vous choisissez.
- Les heures qui n’ont pas été observées en entier sont signalées. Seuls des nombres sont gardés, pas d’images.

## network | Regarder depuis le téléphone à la maison {P}
1. Sous **Settings**, **Viewing on the home network**, choisissez **Add an admin, to begin with**. Ajoutez ensuite chaque personne autorisée, avec un nom et un mot de passe. **Look only** ne permet de rien changer.
2. Cochez **Let other devices at home look**. Si Windows pose une question sur le pare-feu, autorisez Node.js et mediamtx sur les réseaux privés seulement.
3. Saisissez l’adresse affichée dans le navigateur du téléphone. Elle commence par https:// et finit par :47827.
4. La première fois, le navigateur affiche un avertissement, car le certificat a été créé sur votre PC. Comparez l’empreinte avec celle de ProSight, et ne continuez que si elles sont identiques.
![phone] Le direct dans le navigateur d’un téléphone.
Cela ne marche que sur votre réseau domestique. N’ouvrez pas de port pour cela sur votre box.

## copy | Une deuxième copie {P}
Sous **Settings**, **Second copy**, les enregistrements avec événements et ceux qui sont protégés sont copiés sur un autre disque ou dans un dossier réseau, au cas où le PC serait volé ou son disque en panne. Choisissez le dossier, la place qu’il peut prendre et ce qui est copié.
Si le dossier réseau demande un mot de passe, ouvrez-le une fois dans l’Explorateur Windows et laissez Windows le retenir. Les copies ne sont pas chiffrées, et elles restent quand vous supprimez l’original.

## account | Compte et abonnement
Aucun compte n’est nécessaire pour regarder et enregistrer. Si vous vous êtes abonné dans ProSight pour Android avant le 28 décembre 2026, cet abonnement fonctionne aussi sur le PC : ouvrez **Account** et connectez-vous avec le même compte. Un abonnement Android pris à partir de ce jour ne couvre que le téléphone. Vous pouvez aussi acheter Pro dans le programme, sous **Account** : à l’année, pour votre PC et votre téléphone Android, ou en un seul paiement, pour votre PC uniquement. Vous voyez le prix dans votre monnaie, taxes éventuelles comprises, avant de payer. Si vous vous connectez avec Google sur le téléphone, choisissez **Sign in with Google**.
- Le PC doit accéder à Internet au moins tous les 14 jours pour confirmer l’abonnement.
- Quand il prend fin, tout ce qui a été enregistré reste et peut être lu et téléchargé.

## update | Mettre à jour et désinstaller
- Il n’y a pas de mise à jour automatique. Installez la nouvelle version par-dessus l’ancienne : ProSight termine d’abord ses enregistrements, et caméras, réglages et enregistrements restent.
- Pour le retirer, ouvrez Paramètres, Applications dans Windows. Les enregistrements et les réglages restent sur le disque ; supprimez-les vous-même si vous n’en voulez plus. Les réglages sont dans %LOCALAPPDATA%\EagleVision ProSight.

## help | Quand quelque chose ne marche pas
### La recherche ne trouve pas ma caméra
Activez ONVIF dans la caméra et vérifiez que le PC et la caméra sont sur le même réseau. Les réseaux invités isolent les appareils. Sinon, utilisez **Connect by IP** ou **Enter RTSP URL**.
### La caméra refuse le mot de passe
Il s’agit du nom d’utilisateur et du mot de passe de la caméra elle-même, souvent différents de ceux de l’appli du fabricant. Certaines caméras se bloquent un moment après plusieurs erreurs : attendez quelques minutes.
### Le direct saccade ou reste noir
Choisissez **Low quality** pour cette caméra. Si elle envoie du H.265, réglez son petit flux sur H.264.
### Il y a trop d’événements
Baissez **Sensitivity to movement**, ne cherchez que les personnes et les véhicules, ou dessinez une zone.
### Les personnes ne sont pas reconnues
Vérifiez que **Look for them when something moves** est coché. Si **Settings** indique que le composant Visual C++ manque, installez-le depuis l’adresse Microsoft donnée et redémarrez ProSight.
### Des enregistrements manquent
Regardez sous **Events**, **Problems**. Souvent, le PC était en veille ou la caméra injoignable.
### Le téléphone n’ouvre pas la page
Le téléphone et le PC doivent être sur le même réseau, et le pare-feu doit autoriser Node.js sur les réseaux privés.
### L’abonnement n’est pas reconnu
Connectez-vous sur le PC avec le même compte que sur le téléphone, puis choisissez **Check again** sous **Account**. Un abonnement Android pris à partir du 28 décembre 2026 ne couvre que le téléphone.
### Cela ne marche toujours pas
Écrivez à [support@dimitec.ca](mailto:support@dimitec.ca) avec le modèle de la caméra et ce que vous voyez. Le journal est %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Il peut contenir les noms et adresses de vos caméras : relisez-le avant de l’envoyer.
