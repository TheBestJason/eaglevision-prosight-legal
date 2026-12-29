t: ProSight dla Windows: instrukcja obsługi
d: Jak zainstalować ProSight na komputerze, dodać kamery RTSP i ONVIF, nagrywać, znajdować zdarzenia, ustawić reguły bezpieczeństwa i liczenie osób oraz oglądać z telefonu w domu.
h1: ProSight dla Windows: instrukcja obsługi
lede: Krok po kroku, od instalacji po liczenie osób. Dla wersji 0.7.1 (beta).
toc: Spis treści
plus: Plus
intro: Program działa w 14 językach, także po polsku; język wybiera się w **Settings**. Przyciski i ustawienia podajemy tu pogrubione, pod nazwami z programu. Obrazy pokazują wersję angielską. To, co oznaczono {P}, wymaga Pro.
back: O programie ProSight dla Windows

## install | Instalacja i uruchomienie
1. Pobierz instalator ze strony [ProSight dla Windows](../) i otwórz go. Windows ostrzega o nieznanym wydawcy, bo wersja beta nie jest jeszcze podpisana. Na tej stronie piszemy, co wtedy zrobić i kiedy lepiej poczekać.
2. Postępuj zgodnie z instalatorem. Uprawnienia administratora nie są potrzebne; program instaluje się tylko dla Twojego użytkownika Windows.
3. ProSight otwiera się we własnym oknie i ma ikonę obok zegara.
- Zamknięcie okna nie przerywa nagrywania. Aby je zakończyć, kliknij ikonę prawym przyciskiem i wybierz **Quit and stop recording**.
- Aby nagrywać po każdym ponownym uruchomieniu, otwórz **Settings** i zaznacz **Start with Windows and record in the background**. Nagrywanie zaczyna się po zalogowaniu do Windows.
- Uśpiony komputer niczego nie nagrywa. W ustawieniach zasilania Windows ustaw usypianie na „Nigdy” przy zasilaniu z sieci. Ekran może się wyłączać.

## add | Dodawanie kamery
Przygotuj nazwę użytkownika i hasło kamery. W wielu modelach trzeba najpierw włączyć RTSP lub ONVIF w aplikacji producenta albo na stronie kamery. [Poradniki o kamerach](https://guides.dimitec.ca/) pokazują, jak to zrobić, marka po marce.
1. Na stronie **Live** wybierz **Add camera**, a potem **Scan network**.
2. Wybierz kamerę z listy, wpisz nazwę użytkownika i hasło, a następnie wybierz **Fetch streams**.
3. Największy obraz wybierz przez **use as main**, a mały przez **use as sub**. Mały służy do wykrywania ruchu i oszczędza komputerowi dużo pracy.
4. Nazwij kamerę, wybierz sposób nagrywania i zakończ przez **Add camera**.
![add] Dodawanie kamery po adresie.
Nie ma jej na liście? Wpisz jej adres obok **Camera not listed?** i wybierz **Connect by IP**. Bez ONVIF otwórz **Enter RTSP URL**: po podaniu adresu kamery **Find stream URL** wypróbuje typowe adresy za Ciebie. **Test connection** pokaże, czy działa.

## live | Podgląd na żywo
- Najedź myszą na obraz, aby zobaczyć przyciski: dźwięk, **High quality** lub **Low quality**, **Save picture**, **Last 5 min** i **Full screen**.
- Powiększaj obraz przyciskami + i −.
- **Layout** wybiera stałe siatki albo jedną dużą kamerę z pozostałymi obok. **Move on** samo pokazuje kolejne kamery. {P}
- Kamery obrotowe mają przycisk **Move**: przytrzymaj strzałkę, aby obracać, a + i −, aby zmieniać zoom. Po puszczeniu kamera się zatrzymuje. Zapisane pozycje są przechowywane w samej kamerze.

## record | Co ma być nagrywane
Otwórz **Settings** obok nazwy kamery.
- **Record events** zachowuje to, co się rusza, razem z sekundami przed i po. Tak zaczyna każda nowa kamera.
- **Record all the time** zachowuje każdą minutę i zajmuje dużo więcej miejsca.
- **Record on a schedule** nagrywa tylko w ustawionych godzinach. {P}
- **Do not record** pokazuje tylko podgląd na żywo.
Przy nagrywaniu zdarzeń bezpiecznym wyborem jest **Any movement**. **Only when people or vehicles are seen** oszczędza miejsce, ale rozpoznawanie czasem coś przeoczy, a tego, czego nie nagrano, nie da się już odnaleźć.
Za dużo ruchu albo za mało? Zmień **Sensitivity to movement**. To, ile sekund przed i po jest zachowywanych, ustawisz w **Settings**, **Movement**.

## space | Miejsce na dysku
W **Settings**, **Where recordings go** wybierasz folder, ile miejsca mogą zająć nagrania i ile zawsze ma zostać wolne. Po około dziesięciu minutach nagrywania ProSight pokazuje, ile dni się zmieści.
- Gdy miejsce się skończy, usuwane są najstarsze nagrania. Zamiast tego możesz wybrać **Stop recording**.
- Bez subskrypcji nagrania są przechowywane 3 dni. Z subskrypcją czas wybierasz samodzielnie i możesz używać kilku dysków i limitów dla poszczególnych kamer. {P}
- Jeśli zmiana miałaby usunąć nagrania, ProSight najpierw mówi ile i czeka na Twoją odpowiedź.
- Nagrania to zwykłe pliki MP4, domyślnie w folderze Videos\ProSight. Nie są szyfrowane: użyj funkcji BitLocker, jeśli komputer może zostać skradziony.

## playback | Znajdowanie i zapisywanie nagrań
1. Otwórz **Playback** i wybierz dzień oraz kamerę. Z subskrypcją można odtwarzać razem do 4 kamer. {P}
2. Kliknij oś czasu, aby przejść do danej chwili. Kółkiem myszy ją powiększysz. Kolory pokazują ruch, osoby, pojazdy i zwierzęta.
3. Przeciągnij po osi czasu, aby zaznaczyć fragment, albo użyj **Set start** i **Set end**.
- **Protect** chroni zaznaczone nagrania przed usunięciem dla zwolnienia miejsca.
- **Export clip** zapisuje dokładnie zaznaczony fragment jako jeden plik MP4. {P}
- **Download this file** zapisuje cały plik nagrania, a **Save picture** pojedynczy obraz.
- **Delete** usuwa całe pliki, czyli nieco więcej niż zaznaczenie. ProSight najpierw pyta.
![playback] Odtwarzanie z osią czasu.

## events | Zdarzenia i problemy
**Events** pokazuje, co się poruszyło, ze zdjęciem. Szukaj według kamery, rodzaju, reguły, dnia i godziny, a kliknięcie zdarzenia je odtworzy.
W **Problems** przez 90 dni widać, kiedy kamera nie odpowiadała, była zasłonięta, odwrócona lub nieostra, kiedy dysk był pełny i kiedy ProSight nie działał. Dostajesz też powiadomienie, gdy problem się zaczyna.
Powiadomienia o ruchu włączysz w **Settings**, **Movement**. {P}

## detect | Osoby, pojazdy i zwierzęta
Komputer szuka ich, gdy coś się rusza. W ustawieniach kamery wybierasz, czego szukać, oraz **How sure it has to be**: wyższa wartość to mniej pomyłek, ale też więcej przeoczeń.
- W **Settings**, **People, vehicles and animals** ustawiasz, ile mocy procesora wolno użyć. Nagrywanie zawsze ma pierwszeństwo.
- **More accurate** rzadziej przeocza to, co małe lub dalekie, i wymaga około cztery razy więcej pracy. ProSight najpierw mierzy możliwości komputera. {P}
- **Use the graphics chip** odciąża procesor. Nie pozwala na więcej kamer. {P}
- **Also note what the camera notices itself** dodaje alerty samej kamery, jeśli udostępnia je przez ONVIF.
Rozpoznawanie czasem się myli, zwłaszcza nocą, w deszczu i w tłumie.

## rules | Reguły bezpieczeństwa {P}
Reguły rysuje się na obrazie, w ustawieniach kamery, w części **Security rules**.
1. Wybierz rodzaj obok **Draw:**.
2. Kliknij narożniki obszaru na ziemi albo dwa końce linii, a potem **Done**.
3. Nadaj nazwę i wybierz, kogo i kiedy dotyczy. Zakończ przez **Save**.
- **Zone**: ktoś wchodzi, wychodzi lub jest w środku.
- **Line**: ktoś ją przekracza, w jedną stronę lub w obie.
- **Staying too long**: ktoś pozostaje w obszarze dłużej niż ustawiona liczba sekund.
- **No parking zone**: pojazd stoi tam dłużej niż ustawiona liczba minut.
- **Too many people**: więcej osób naraz, niż dopuszczasz.
![rules] Dwie strefy na ulicy, jedna z nich z dniami i godzinami.
Liczy się miejsce, w którym są stopy lub koła, więc rysuj obszary na ziemi. Reguły mówią, co widziała kamera. Nie są systemem alarmowym i nie wiedzą, co jest dozwolone.

## count | Liczenie osób {P}
1. W ustawieniach kamery, w części **Security rules**, wybierz **Counting line** i narysuj ją w poprzek całego wejścia.
2. Sprawdź, która strona to „wejście”. **Swap in and out** ją odwraca.
3. Nadaj liniom przy kilku drzwiach tę samą nazwę miejsca, a zostaną zsumowane.
4. Liczby są na stronie **Counting**, według dnia, tygodnia i miesiąca. **Save as CSV** je eksportuje.
![counting] Strona liczenia. Liczby są zmyślone.
- Zamontuj kamerę wysoko obok drzwi lub nad nimi, skierowaną ukośnie w dół, tak by widzieć ludzi po obu stronach linii.
- Liczba osób w środku to szacunek, który w ciągu dnia traci dokładność. **Correct** ją poprawia, a o wybranej godzinie liczenie zaczyna się znów od 0.
- Godziny, które nie były obserwowane w całości, są oznaczone. Zapisywane są tylko liczby, bez obrazów.

## network | Podgląd z telefonu w domu {P}
1. W **Settings**, **Viewing on the home network** wybierz **Add an admin, to begin with**. Potem dodaj wszystkich, którzy mogą oglądać, każdego z nazwą i hasłem. **Look only** nie pozwala niczego zmieniać.
2. Zaznacz **Let other devices at home look**. Jeśli Windows zapyta o zaporę, zezwól programom Node.js i mediamtx tylko w sieciach prywatnych.
3. Wpisz podany tam adres w przeglądarce telefonu. Zaczyna się od https:// i kończy na :47827.
4. Za pierwszym razem przeglądarka ostrzega, bo certyfikat powstał na Twoim komputerze. Porównaj odcisk z tym w ProSight i kontynuuj tylko wtedy, gdy są takie same.
![phone] Podgląd na żywo w przeglądarce telefonu.
Działa to tylko w sieci domowej. Nie otwieraj w tym celu portu w routerze.

## copy | Druga kopia {P}
W **Settings**, **Second copy** nagrania ze zdarzeniami i nagrania chronione są kopiowane na inny dysk lub do folderu sieciowego, na wypadek kradzieży komputera albo awarii dysku. Wybierz folder, ile miejsca może zająć i co ma być kopiowane.
Jeśli folder sieciowy wymaga hasła, otwórz go raz w Eksploratorze Windows i pozwól systemowi je zapamiętać. Kopie nie są szyfrowane i zostają, gdy usuniesz oryginał.

## account | Konto i subskrypcja
Do oglądania i nagrywania konto nie jest potrzebne. Jeśli subskrypcja w ProSight na Androida została wykupiona przed 28 grudnia 2026, działa także na komputerze: otwórz **Account** i zaloguj się na to samo konto. Subskrypcja z Androida kupiona od tego dnia obejmuje tylko telefon. Pro można też kupić w programie, w sekcji **Account**: na rok, na komputer i telefon z Androidem, albo z jednorazową opłatą, tylko na komputer. Przed zapłatą zobaczysz cenę w swojej walucie, z ewentualnym podatkiem. Jeśli na telefonie logujesz się przez Google, wybierz **Sign in with Google**.
- Komputer musi połączyć się z internetem co najmniej raz na 14 dni, aby potwierdzić subskrypcję.
- Gdy się skończy, wszystko, co nagrano, zostaje i można to odtwarzać i pobierać.

## update | Aktualizacja i odinstalowanie
- Nie ma automatycznych aktualizacji. Zainstaluj nową wersję na starej: ProSight najpierw dokończy nagrania, a kamery, ustawienia i nagrania zostaną.
- Program usuniesz w Windows przez Ustawienia, Aplikacje. Nagrania i ustawienia zostają na dysku; usuń je samodzielnie, jeśli ich już nie chcesz. Ustawienia są w %LOCALAPPDATA%\EagleVision ProSight.

## help | Gdy coś nie działa
### Wyszukiwanie nie znajduje mojej kamery
Włącz ONVIF w kamerze i sprawdź, czy komputer i kamera są w tej samej sieci. Sieci dla gości oddzielają urządzenia od siebie. W przeciwnym razie użyj **Connect by IP** lub **Enter RTSP URL**.
### Kamera odrzuca hasło
Chodzi o nazwę użytkownika i hasło samej kamery, często inne niż w aplikacji producenta. Niektóre kamery blokują się na jakiś czas po kilku błędnych próbach: poczekaj kilka minut.
### Obraz na żywo się zacina lub jest czarny
Wybierz dla tej kamery **Low quality**. Jeśli wysyła H.265, ustaw jej mały strumień na H.264.
### Jest zbyt wiele zdarzeń
Zmniejsz **Sensitivity to movement**, szukaj tylko osób i pojazdów albo narysuj strefę.
### Osoby nie są rozpoznawane
Sprawdź, czy zaznaczono **Look for them when something moves**. Jeśli **Settings** informuje o braku składnika Visual C++, zainstaluj go spod podanego tam adresu Microsoft i uruchom ProSight ponownie.
### Brakuje nagrań
Zajrzyj do **Events**, **Problems**. Często komputer był uśpiony albo kamera nieosiągalna.
### Telefon nie otwiera strony
Telefon i komputer muszą być w tej samej sieci, a zapora musi zezwalać programowi Node.js w sieciach prywatnych.
### Subskrypcja nie jest rozpoznawana
Zaloguj się na komputerze na to samo konto co w telefonie, a potem wybierz **Check again** w **Account**. Subskrypcja z Androida kupiona od 28 grudnia 2026 obejmuje tylko telefon.
### Nadal nie działa
Napisz na [support@dimitec.ca](mailto:support@dimitec.ca), podając model kamery i to, co widzisz. Dziennik to %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Może zawierać nazwy i adresy Twoich kamer, więc przejrzyj go przed wysłaniem.
