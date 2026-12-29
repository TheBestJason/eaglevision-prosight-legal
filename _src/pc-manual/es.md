t: ProSight para Windows: manual de uso
d: Cómo instalar ProSight en un PC, añadir cámaras RTSP y ONVIF, grabar, encontrar eventos, crear reglas de seguridad y conteo de personas, y ver desde el teléfono en casa.
h1: ProSight para Windows: manual de uso
lede: De la instalación al conteo de personas, paso a paso. Para la versión 0.7.1 (beta).
toc: Contenido
plus: Plus
intro: El programa está en 14 idiomas, también en español; el idioma se elige en **Settings**. Los botones y ajustes aparecen aquí en negrita, con el nombre que tienen en el programa. Las imágenes muestran la versión en inglés. Lo marcado con {P} necesita Pro.
back: Acerca de ProSight para Windows

## install | Instalar y empezar
1. Descarga el instalador de la página [ProSight para Windows](../) y ábrelo. Windows avisa de un editor desconocido porque la beta aún no está firmada. En esa página se explica qué hacer y cuándo es mejor esperar.
2. Sigue el instalador. No hace falta ser administrador; se instala solo para tu usuario de Windows.
3. ProSight se abre en su propia ventana, con un icono junto al reloj.
- Cerrar la ventana no detiene la grabación. Para terminarla, haz clic derecho en el icono y elige **Quit and stop recording**.
- Para grabar después de cada reinicio, abre **Settings** y marca **Start with Windows and record in the background**. Empieza cuando hayas iniciado sesión en Windows.
- Un PC suspendido no graba nada. En las opciones de energía de Windows, pon la suspensión en «Nunca» con corriente. La pantalla sí puede apagarse.

## add | Añadir una cámara
Ten a mano el usuario y la contraseña de la cámara. En muchas hay que activar antes RTSP u ONVIF en la app del fabricante o en la página de la propia cámara. Las [guías de cámaras](https://guides.dimitec.ca/) explican cómo, marca por marca.
1. En la página **Live** elige **Add camera** y luego **Scan network**.
2. Elige tu cámara en la lista, escribe su usuario y contraseña, y elige **Fetch streams**.
3. Toma la imagen más grande con **use as main** y una pequeña con **use as sub**. La pequeña sirve para detectar movimiento y le ahorra mucho trabajo al PC.
4. Ponle un nombre a la cámara, elige cómo grabar y termina con **Add camera**.
![add] Añadir una cámara por su dirección.
¿No está en la lista? Escribe su dirección junto a **Camera not listed?** y elige **Connect by IP**. Sin ONVIF, abre **Enter RTSP URL**: con la dirección de la cámara, **Find stream URL** prueba por ti las direcciones habituales. **Test connection** muestra si funciona.

## live | Ver en vivo
- Pasa el ratón por una imagen para ver sus botones: sonido, **High quality** o **Low quality**, **Save picture**, **Last 5 min** y **Full screen**.
- Amplía la imagen con + y −.
- **Layout** elige cuadrículas fijas o una cámara grande con las demás al lado. **Move on** pasa solo a las siguientes cámaras. {P}
- Las cámaras que se mueven tienen un botón **Move**: mantén pulsada una flecha para girar, y + y − para el zoom. La cámara se detiene al soltar. Las posiciones que guardas quedan en la propia cámara.

## record | Elegir qué se graba
Abre **Settings** junto al nombre de la cámara.
- **Record events** guarda lo que se mueve, con los segundos de antes y después. Las cámaras nuevas empiezan así.
- **Record all the time** guarda cada minuto y ocupa mucho más espacio.
- **Record on a schedule** graba solo en las horas que fijes. {P}
- **Do not record** muestra solo la vista en vivo.
Al grabar eventos, **Any movement** es la opción segura. **Only when people or vehicles are seen** ahorra espacio, pero la detección pasa cosas por alto, y lo que no se grabó no se puede recuperar.
¿Demasiado movimiento o muy poco? Cambia **Sensitivity to movement**. Los segundos que se guardan antes y después están en **Settings**, **Movement**.

## space | Espacio en el disco
En **Settings**, **Where recordings go** eliges la carpeta, cuánto espacio pueden usar las grabaciones y cuánto queda siempre libre. Tras unos diez minutos de grabación, ProSight muestra cuántos días caben.
- Cuando el espacio se llena, se borran las grabaciones más antiguas. En su lugar puedes elegir **Stop recording**.
- Sin suscripción, las grabaciones se guardan 3 días. Con ella eliges cuánto tiempo, y puedes usar varios discos y límites por cámara. {P}
- Si un cambio fuera a borrar grabaciones, ProSight dice antes cuántas y espera tu respuesta.
- Las grabaciones son archivos MP4 normales, al principio en la carpeta Videos\ProSight. No están cifradas: usa BitLocker si pudieran robarte el PC.

## playback | Encontrar y guardar una grabación
1. Abre **Playback** y elige el día y la cámara. Con la suscripción se reproducen juntas hasta 4 cámaras. {P}
2. Haz clic en la línea de tiempo para ir a un momento. Usa la rueda para ampliarla. Los colores muestran movimiento, personas, vehículos y animales.
3. Arrastra sobre la línea de tiempo para seleccionar un tramo, o usa **Set start** y **Set end**.
- **Protect** evita que las grabaciones seleccionadas se borren para hacer sitio.
- **Export clip** guarda exactamente el tramo elegido en un archivo MP4. {P}
- **Download this file** guarda el archivo completo, y **Save picture** una imagen fija.
- **Delete** borra archivos enteros, o sea, algo más de lo seleccionado. ProSight pregunta antes.
![playback] Reproducción con la línea de tiempo.

## events | Eventos y problemas
**Events** muestra lo que se movió, con una imagen. Busca por cámara, tipo, regla, día y hora, y haz clic en un evento para reproducirlo.
En **Problems** ves durante 90 días cuándo una cámara no respondía o estaba tapada, girada o borrosa, cuándo se llenó un disco y cuándo ProSight no estaba en marcha. También recibes un aviso cuando empieza un problema.
Los avisos de movimiento se activan en **Settings**, **Movement**. {P}

## detect | Personas, vehículos y animales
Tu PC los busca cuando algo se mueve. En los ajustes de la cámara eliges qué buscar y **How sure it has to be**: un número más alto significa menos errores, pero también más cosas sin detectar.
- En **Settings**, **People, vehicles and animals** fijas cuánto procesador puede usar. La grabación siempre va primero.
- **More accurate** pasa por alto menos cosas pequeñas o lejanas y da unas cuatro veces más trabajo. ProSight mide antes lo que puede tu PC. {P}
- **Use the graphics chip** alivia el procesador. No permite tener más cámaras. {P}
- **Also note what the camera notices itself** añade los avisos de la propia cámara, si los ofrece por ONVIF.
La detección se equivoca, sobre todo de noche, con lluvia y entre mucha gente.

## rules | Reglas de seguridad {P}
Las reglas se dibujan sobre la imagen, en los ajustes de la cámara, en **Security rules**.
1. Elige un tipo junto a **Draw:**.
2. Haz clic en las esquinas de la zona en el suelo, o en los dos extremos de una línea, y luego en **Done**.
3. Ponle un nombre y elige para quién es y cuándo se aplica. Termina con **Save**.
- **Zone**: alguien entra, sale o está dentro.
- **Line**: alguien la cruza, en una dirección o en ambas.
- **Staying too long**: alguien se queda en la zona más de los segundos que fijes.
- **No parking zone**: un vehículo está ahí más de los minutos que fijes.
- **Too many people**: más personas a la vez de las que permites.
![rules] Dos zonas en una calle, una de ellas con días y horas.
Cuenta dónde están los pies o las ruedas, así que dibuja las zonas en el suelo. Las reglas dicen lo que vio una cámara. No son un sistema de alarma y no saben qué está permitido.

## count | Contar personas {P}
1. En los ajustes de la cámara, en **Security rules**, elige **Counting line** y dibújala a lo ancho de toda la entrada.
2. Comprueba qué lado es «dentro». **Swap in and out** lo invierte.
3. Da el mismo nombre de lugar a las líneas de varias puertas y se sumarán.
4. Los números están en la página **Counting**, por día, semana y mes. **Save as CSV** los exporta.
![counting] La página de conteo. Los números son inventados.
- Coloca la cámara alta, junto a la puerta o encima, mirando hacia abajo en ángulo, con espacio para ver a la gente a ambos lados de la línea.
- El número de personas dentro es una estimación y se desvía a lo largo del día. **Correct** lo corrige, y vuelve a 0 a la hora que elijas.
- Las horas que no se observaron por completo aparecen marcadas. Solo se guardan números, no imágenes.

## network | Ver desde el teléfono en casa {P}
1. En **Settings**, **Viewing on the home network** elige **Add an admin, to begin with**. Después añade a quienes puedan mirar, cada uno con nombre y contraseña. Con **Look only** no se puede cambiar nada.
2. Marca **Let other devices at home look**. Si Windows pregunta por el firewall, permite Node.js y mediamtx solo en redes privadas.
3. Escribe la dirección que aparece allí en el navegador del teléfono. Empieza por https:// y termina en :47827.
4. La primera vez el navegador avisa, porque el certificado se creó en tu PC. Compara la huella digital con la de ProSight y continúa solo si son iguales.
![phone] La vista en vivo en el navegador de un teléfono.
Funciona solo en tu red doméstica. No abras un puerto en el router para esto.

## copy | Una segunda copia {P}
En **Settings**, **Second copy**, las grabaciones con eventos y las protegidas se copian a otro disco o a una carpeta de red, por si roban el PC o falla su disco. Elige la carpeta, cuánto espacio puede usar y qué se copia.
Si la carpeta de red pide contraseña, ábrela una vez en el Explorador de Windows y deja que Windows la recuerde. Las copias no están cifradas y permanecen cuando borras el original.

## account | Cuenta y suscripción
No necesitas cuenta para ver y grabar. Si te suscribiste en ProSight para Android antes del 28 de diciembre de 2026, esa suscripción también funciona en el PC: abre **Account** e inicia sesión con la misma cuenta. Una suscripción de Android contratada desde ese día cubre solo el teléfono. También puedes comprar Pro en el programa, en **Account**: por año, para tu PC y tu teléfono Android, o con un pago único, solo para tu PC. Ves el precio en tu moneda, con los impuestos que haya, antes de pagar. Si en el teléfono inicias sesión con Google, elige **Sign in with Google**.
- El PC tiene que conectarse a internet al menos cada 14 días para confirmar la suscripción.
- Cuando termina, todo lo grabado se queda y se puede reproducir y descargar.

## update | Actualizar y desinstalar
- No hay actualizaciones automáticas. Instala la versión nueva sobre la anterior: ProSight termina antes sus grabaciones, y las cámaras, los ajustes y las grabaciones se conservan.
- Quítalo en Windows desde Configuración, Aplicaciones. Las grabaciones y los ajustes quedan en el disco; bórralos tú si ya no los quieres. Los ajustes están en %LOCALAPPDATA%\EagleVision ProSight.

## help | Cuando algo no funciona
### La búsqueda no encuentra mi cámara
Activa ONVIF en la cámara y comprueba que el PC y la cámara estén en la misma red. Las redes de invitados separan los dispositivos. Si no, usa **Connect by IP** o **Enter RTSP URL**.
### La cámara rechaza la contraseña
Son el usuario y la contraseña de la propia cámara, que a menudo no son los de la app del fabricante. Algunas cámaras se bloquean un rato tras varios intentos fallidos: espera unos minutos.
### La imagen en vivo va a saltos o se queda en negro
Elige **Low quality** para esa cámara. Si envía H.265, pon su flujo pequeño en H.264.
### Hay demasiados eventos
Baja **Sensitivity to movement**, busca solo personas y vehículos, o dibuja una zona.
### No reconoce a las personas
Comprueba que **Look for them when something moves** esté marcado. Si **Settings** dice que falta el componente Visual C++, instálalo desde la dirección de Microsoft que aparece allí y vuelve a abrir ProSight.
### Faltan grabaciones
Mira en **Events**, **Problems**. A menudo el PC estaba suspendido o la cámara no respondía.
### El teléfono no abre la página
El teléfono y el PC deben estar en la misma red, y el firewall debe permitir Node.js en redes privadas.
### No reconoce la suscripción
Inicia sesión en el PC con la misma cuenta que en el teléfono y elige **Check again** en **Account**. Una suscripción de Android contratada desde el 28 de diciembre de 2026 cubre solo el teléfono.
### Sigue sin funcionar
Escribe a [support@dimitec.ca](mailto:support@dimitec.ca) con el modelo de la cámara y lo que ves. El registro es %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Puede contener nombres y direcciones de tus cámaras, así que revísalo antes de enviarlo.
