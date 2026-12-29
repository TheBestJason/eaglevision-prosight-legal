t: ProSight untuk Windows: panduan pengguna
d: Cara memasang ProSight di PC, menambahkan kamera RTSP dan ONVIF, merekam, mencari kejadian, mengatur aturan keamanan dan penghitungan orang, serta melihat dari ponsel di rumah.
h1: ProSight untuk Windows: panduan pengguna
lede: Dari pemasangan sampai menghitung orang, langkah demi langkah. Untuk versi 0.7.1 (beta).
toc: Daftar isi
plus: Plus
intro: Program ini tersedia dalam 14 bahasa, termasuk bahasa Indonesia; bahasanya dipilih di **Settings**. Tombol dan pengaturan ditulis tebal di sini dengan nama yang dipakai di program. Gambar menampilkan versi bahasa Inggris. Bagian bertanda {P} memerlukan Pro.
back: Tentang ProSight untuk Windows

## install | Memasang dan memulai
1. Unduh penginstal dari halaman [ProSight untuk Windows](../) lalu buka. Windows memperingatkan tentang penerbit yang tidak dikenal karena versi beta belum ditandatangani. Halaman itu menjelaskan apa yang perlu dilakukan dan kapan sebaiknya menunggu.
2. Ikuti langkah pemasangan. Tidak perlu hak administrator; program dipasang hanya untuk pengguna Windows Anda.
3. ProSight terbuka di jendelanya sendiri, dengan ikon di dekat jam.
- Menutup jendela tidak menghentikan perekaman. Untuk mengakhirinya, klik kanan ikon dan pilih **Quit and stop recording**.
- Agar merekam setiap kali PC dinyalakan ulang, buka **Settings** dan centang **Start with Windows and record in the background**. Perekaman mulai setelah Anda masuk ke Windows.
- PC yang tidur tidak merekam apa pun. Di pengaturan daya Windows, atur mode tidur ke “Tidak pernah” saat tersambung listrik. Layar boleh mati.

## add | Menambahkan kamera
Siapkan nama pengguna dan kata sandi kamera. Pada banyak kamera, RTSP atau ONVIF harus diaktifkan dulu di aplikasi pembuatnya atau di halaman kamera itu sendiri. [Panduan kamera](https://guides.dimitec.ca/) menunjukkan caranya, merek demi merek.
1. Di halaman **Live** pilih **Add camera**, lalu **Scan network**.
2. Pilih kamera Anda di daftar, masukkan nama pengguna dan kata sandinya, lalu pilih **Fetch streams**.
3. Ambil gambar terbesar dengan **use as main** dan gambar kecil dengan **use as sub**. Yang kecil dipakai untuk mendeteksi gerakan dan sangat meringankan kerja PC.
4. Beri nama kamera, pilih cara merekam, dan selesaikan dengan **Add camera**.
![add] Menambahkan kamera lewat alamatnya.
Tidak ada di daftar? Ketik alamatnya di samping **Camera not listed?** dan pilih **Connect by IP**. Tanpa ONVIF, buka **Enter RTSP URL**: dengan alamat kamera, **Find stream URL** mencoba alamat yang lazim untuk Anda. **Test connection** menunjukkan apakah berhasil.

## live | Melihat langsung
- Arahkan tetikus ke gambar untuk melihat tombolnya: suara, **High quality** atau **Low quality**, **Save picture**, **Last 5 min**, dan **Full screen**.
- Perbesar gambar dengan + dan −.
- **Layout** memilih kisi tetap atau satu kamera besar dengan yang lain di sampingnya. **Move on** berpindah sendiri ke kamera berikutnya. {P}
- Kamera yang bisa bergerak punya tombol **Move**: tahan panah untuk memutar, + dan − untuk zoom. Kamera berhenti saat Anda melepasnya. Posisi yang Anda simpan disimpan di kamera itu sendiri.

## record | Memilih apa yang direkam
Buka **Settings** di samping nama kamera.
- **Record events** menyimpan yang bergerak, beserta beberapa detik sebelum dan sesudahnya. Kamera baru dimulai seperti ini.
- **Record all the time** menyimpan setiap menit dan memakan ruang jauh lebih banyak.
- **Record on a schedule** hanya merekam pada jam yang Anda tentukan. {P}
- **Do not record** hanya menampilkan tampilan langsung.
Untuk perekaman kejadian, **Any movement** adalah pilihan yang aman. **Only when people or vehicles are seen** menghemat ruang, tetapi pengenalan kadang terlewat, dan yang tidak direkam tidak bisa dicari lagi.
Gerakan terlalu banyak atau terlalu sedikit? Ubah **Sensitivity to movement**. Jumlah detik yang disimpan sebelum dan sesudahnya ada di **Settings**, **Movement**.

## space | Ruang di disk
Di **Settings**, **Where recordings go**, Anda memilih folder, berapa banyak ruang yang boleh dipakai rekaman, dan berapa yang selalu dikosongkan. Setelah sekitar sepuluh menit merekam, ProSight menunjukkan berapa hari yang muat.
- Saat ruang penuh, rekaman tertua dihapus. Sebagai gantinya Anda bisa memilih **Stop recording**.
- Tanpa langganan, rekaman disimpan 3 hari. Dengan langganan, Anda menentukan lamanya sendiri dan bisa memakai beberapa disk serta batas untuk tiap kamera. {P}
- Jika suatu perubahan akan menghapus rekaman, ProSight lebih dulu memberi tahu berapa banyak dan menunggu jawaban Anda.
- Rekaman adalah berkas MP4 biasa, awalnya di folder Videos\ProSight. Berkasnya tidak dienkripsi: gunakan BitLocker jika PC bisa dicuri.

## playback | Mencari dan menyimpan rekaman
1. Buka **Playback** lalu pilih hari dan kamera. Dengan langganan, hingga 4 kamera diputar bersamaan. {P}
2. Klik garis waktu untuk menuju suatu saat. Gulir untuk memperbesar. Warna menunjukkan gerakan, orang, kendaraan, dan hewan.
3. Seret pada garis waktu untuk memilih suatu bagian, atau gunakan **Set start** dan **Set end**.
- **Protect** mencegah rekaman terpilih dihapus untuk memberi ruang.
- **Export clip** menyimpan persis bagian terpilih sebagai satu berkas MP4. {P}
- **Download this file** menyimpan seluruh berkas rekaman, dan **Save picture** satu gambar diam.
- **Delete** menghapus berkas utuh, jadi sedikit lebih banyak dari pilihan Anda. ProSight bertanya dulu.
![playback] Pemutaran dengan garis waktu.

## events | Kejadian dan masalah
**Events** menampilkan yang bergerak, beserta gambarnya. Cari menurut kamera, jenis, aturan, hari, dan jam, lalu klik suatu kejadian untuk memutarnya.
Di **Problems** Anda bisa melihat selama 90 hari kapan kamera hilang, tertutup, berubah arah, atau buram, kapan disk penuh, dan kapan ProSight tidak berjalan. Anda juga diberi tahu saat suatu masalah dimulai.
Pemberitahuan gerakan dinyalakan di **Settings**, **Movement**. {P}

## detect | Orang, kendaraan, dan hewan
PC Anda mencarinya saat ada yang bergerak. Di pengaturan kamera Anda memilih apa yang dicari dan **How sure it has to be**: angka lebih tinggi berarti lebih sedikit kesalahan, tetapi juga lebih banyak yang terlewat.
- Di **Settings**, **People, vehicles and animals**, Anda menentukan seberapa besar prosesor boleh dipakai. Perekaman selalu didahulukan.
- **More accurate** lebih jarang melewatkan yang kecil atau jauh, dan butuh kerja sekitar empat kali lipat. ProSight lebih dulu mengukur kemampuan PC Anda. {P}
- **Use the graphics chip** meringankan prosesor. Ini tidak memungkinkan lebih banyak kamera. {P}
- **Also note what the camera notices itself** menambahkan peringatan dari kamera sendiri, jika tersedia lewat ONVIF.
Pengenalan bisa salah, terutama pada malam hari, saat hujan, dan di keramaian.

## rules | Aturan keamanan {P}
Aturan digambar pada tampilan, di pengaturan kamera pada bagian **Security rules**.
1. Pilih jenisnya di samping **Draw:**.
2. Klik sudut-sudut area di tanah, atau kedua ujung garis, lalu **Done**.
3. Beri nama, pilih untuk siapa dan kapan berlaku. Selesaikan dengan **Save**.
- **Zone**: seseorang masuk, keluar, atau berada di dalam.
- **Line**: seseorang melintasinya, satu arah atau dua arah.
- **Staying too long**: seseorang berada di area lebih lama dari jumlah detik yang Anda tentukan.
- **No parking zone**: kendaraan berada di sana lebih lama dari jumlah menit yang Anda tentukan.
- **Too many people**: lebih banyak orang sekaligus daripada yang Anda izinkan.
![rules] Dua zona di sebuah jalan, salah satunya dengan hari dan jam.
Yang dihitung adalah letak kaki atau roda, jadi gambarlah area di tanah. Aturan melaporkan apa yang dilihat kamera. Ini bukan sistem alarm dan tidak tahu apa yang diperbolehkan.

## count | Menghitung orang {P}
1. Di pengaturan kamera, pada **Security rules**, pilih **Counting line** dan gambarlah melintang di seluruh pintu masuk.
2. Periksa sisi mana yang “masuk”. **Swap in and out** membaliknya.
3. Beri nama tempat yang sama untuk garis di beberapa pintu, maka jumlahnya digabung.
4. Angkanya ada di halaman **Counting**, per hari, minggu, dan bulan. **Save as CSV** mengekspornya.
![counting] Halaman penghitungan. Angkanya rekaan.
- Pasang kamera tinggi di samping atau di atas pintu, miring ke bawah, dengan ruang untuk melihat orang di kedua sisi garis.
- Jumlah orang di dalam adalah perkiraan dan makin meleset sepanjang hari. **Correct** membetulkannya, dan hitungan mulai lagi dari 0 pada jam yang Anda pilih.
- Jam yang tidak diamati sepenuhnya diberi tanda. Hanya angka yang disimpan, tanpa gambar.

## network | Melihat dari ponsel di rumah {P}
1. Di **Settings**, **Viewing on the home network**, pilih **Add an admin, to begin with**. Lalu tambahkan semua yang boleh melihat, masing-masing dengan nama dan kata sandi. **Look only** tidak bisa mengubah apa pun.
2. Centang **Let other devices at home look**. Jika Windows bertanya soal firewall, izinkan Node.js dan mediamtx hanya di jaringan privat.
3. Ketik alamat yang ditampilkan di sana pada browser ponsel. Alamatnya diawali https:// dan diakhiri :47827.
4. Browser memperingatkan pada kali pertama karena sertifikatnya dibuat di PC Anda. Bandingkan sidik jarinya dengan yang ada di ProSight, dan lanjutkan hanya jika sama.
![phone] Tampilan langsung di browser ponsel.
Ini hanya bekerja di jaringan rumah Anda. Jangan membuka port di router untuk ini.

## copy | Salinan kedua {P}
Di **Settings**, **Second copy**, rekaman yang memuat kejadian dan yang dilindungi disalin ke disk lain atau folder jaringan, untuk berjaga-jaga jika PC dicuri atau disknya rusak. Pilih folder, berapa banyak ruang yang boleh dipakai, dan apa yang disalin.
Jika folder jaringan meminta kata sandi, buka sekali di Windows Explorer dan biarkan Windows mengingatnya. Salinannya tidak dienkripsi dan tetap ada saat Anda menghapus aslinya.

## account | Akun dan langganan
Anda tidak perlu akun untuk melihat dan merekam. Jika Anda berlangganan di ProSight untuk Android sebelum 28 Desember 2026, langganan itu juga berlaku di PC: buka **Account** dan masuk dengan akun yang sama. Langganan Android yang dibeli mulai hari itu hanya berlaku untuk ponsel. Anda juga dapat membeli Pro di dalam program, di bagian **Account**: per tahun, untuk PC dan ponsel Android Anda, atau sekali bayar, hanya untuk PC Anda. Anda melihat harganya dalam mata uang Anda, beserta pajak jika ada, sebelum membayar. Jika di ponsel Anda masuk dengan Google, pilih **Sign in with Google**.
- PC harus terhubung ke internet setidaknya setiap 14 hari untuk memastikan langganan.
- Saat langganan berakhir, semua yang sudah direkam tetap ada dan bisa diputar serta diunduh.

## update | Memperbarui dan menghapus
- Tidak ada pembaruan otomatis. Pasang versi baru di atas yang lama: ProSight menyelesaikan rekamannya dulu, dan kamera, pengaturan, serta rekaman tetap ada.
- Hapus di Windows lewat Pengaturan, Aplikasi. Rekaman dan pengaturan tetap di disk; hapus sendiri jika tidak diperlukan lagi. Pengaturannya ada di %LOCALAPPDATA%\EagleVision ProSight.

## help | Jika ada yang tidak berfungsi
### Pemindaian tidak menemukan kamera saya
Nyalakan ONVIF di kamera, dan pastikan PC dan kamera berada di jaringan yang sama. Jaringan tamu memisahkan perangkat. Jika tidak bisa, gunakan **Connect by IP** atau **Enter RTSP URL**.
### Kamera menolak kata sandi
Yang diperlukan adalah nama pengguna dan kata sandi kamera itu sendiri, yang sering berbeda dari aplikasi pembuatnya. Beberapa kamera terkunci sebentar setelah beberapa kali salah: tunggu beberapa menit.
### Tampilan langsung tersendat atau tetap hitam
Pilih **Low quality** untuk kamera itu. Jika kamera mengirim H.265, atur aliran kecilnya ke H.264.
### Kejadiannya terlalu banyak
Turunkan **Sensitivity to movement**, cari orang dan kendaraan saja, atau gambarlah sebuah zona.
### Orang tidak dikenali
Pastikan **Look for them when something moves** dicentang. Jika **Settings** menyebutkan komponen Visual C++ tidak ada, pasang dari alamat Microsoft yang tertera di sana dan mulai ulang ProSight.
### Ada rekaman yang hilang
Lihat di **Events**, **Problems**. Sering kali PC sedang tidur atau kamera tidak terjangkau.
### Ponsel tidak bisa membuka halaman
Ponsel dan PC harus berada di jaringan yang sama, dan firewall harus mengizinkan Node.js di jaringan privat.
### Langganan tidak dikenali
Masuk di PC dengan akun yang sama seperti di ponsel, lalu pilih **Check again** di **Account**. Langganan Android yang dibeli mulai 28 Desember 2026 hanya berlaku untuk ponsel.
### Masih belum berfungsi
Kirim email ke [support@dimitec.ca](mailto:support@dimitec.ca) dengan model kamera dan apa yang Anda lihat. Berkas lognya %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Isinya bisa memuat nama dan alamat kamera Anda, jadi periksa dulu sebelum mengirimnya.
