t: Windows için ProSight: kullanım kılavuzu
d: ProSight’ı bilgisayara kurma, RTSP ve ONVIF kamera ekleme, kayıt, olayları bulma, güvenlik kuralları ve kişi sayımı, evde telefondan izleme.
h1: Windows için ProSight: kullanım kılavuzu
lede: Kurulumdan kişi sayımına, adım adım. Sürüm 0.7.1 (beta) için.
toc: İçindekiler
plus: Plus
intro: Program Türkçe dahil 14 dilde kullanılabilir; dil **Settings** altında seçilir. Düğmeler ve ayarlar burada programdaki adlarıyla kalın yazılmıştır. Resimler İngilizce sürümü gösterir. {P} ile işaretli bölümler Pro gerektirir.
back: Windows için ProSight hakkında

## install | Kurma ve başlatma
1. Kurulum dosyasını [Windows için ProSight](../) sayfasından indirip açın. Beta henüz imzalı olmadığı için Windows bilinmeyen yayımcı uyarısı gösterir. Ne yapacağınız ve ne zaman beklemenin daha iyi olacağı o sayfada yazar.
2. Kurulum adımlarını izleyin. Yönetici olmanız gerekmez; yalnızca sizin Windows kullanıcınız için kurulur.
3. ProSight kendi penceresinde açılır ve saatin yanında bir simgesi olur.
- Pencereyi kapatmak kaydı durdurmaz. Durdurmak için simgeye sağ tıklayıp **Quit and stop recording** seçin.
- Her yeniden başlatmadan sonra kayıt yapılması için **Settings** sayfasında **Start with Windows and record in the background** kutusunu işaretleyin. Windows’ta oturum açtığınızda başlar.
- Uyku modundaki bilgisayar hiçbir şey kaydetmez. Windows güç ayarlarında, fişe takılıyken uyku süresini “Hiçbir zaman” yapın. Ekran kapanabilir.

## add | Kamera ekleme
Önce kameranın kullanıcı adını ve parolasını hazırlayın. Birçok kamerada RTSP veya ONVIF’in üreticinin uygulamasından ya da kameranın kendi sayfasından açılması gerekir. [Kamera kılavuzları](https://guides.dimitec.ca/) bunu marka marka gösterir.
1. **Live** sayfasında önce **Add camera**, sonra **Scan network** seçin.
2. Listeden kameranızı seçin, kullanıcı adını ve parolasını yazın ve **Fetch streams** seçin.
3. En büyük görüntüyü **use as main**, küçük bir görüntüyü **use as sub** ile seçin. Küçük olan hareketi algılamak için kullanılır ve bilgisayarın işini çok azaltır.
4. Kameraya bir ad verin, nasıl kaydedileceğini seçin ve **Add camera** ile bitirin.
![add] Adresiyle kamera ekleme.
Listede yok mu? Adresini **Camera not listed?** yanına yazıp **Connect by IP** seçin. ONVIF yoksa **Enter RTSP URL** bölümünü açın: kameranın adresiyle **Find stream URL** alışılmış adresleri sizin için dener. **Test connection** çalışıp çalışmadığını gösterir.

## live | Canlı izleme
- Düğmeleri görmek için fareyi görüntünün üzerine getirin: ses, **High quality** veya **Low quality**, **Save picture**, **Last 5 min** ve **Full screen**.
- Görüntüyü + ve − ile yakınlaştırın.
- **Layout** sabit ızgaraları veya bir büyük kamerayla yanında diğerlerini seçer. **Move on** sıradaki kameralara kendiliğinden geçer. {P}
- Dönebilen kameralarda **Move** düğmesi vardır: çevirmek için bir oku, yakınlaştırmak için + ve − düğmesini basılı tutun. Bıraktığınızda kamera durur. Kaydettiğiniz konumlar kameranın kendisinde tutulur.

## record | Neyin kaydedileceğini seçme
Kamera adının yanındaki **Settings** bağlantısını açın.
- **Record events** hareket eden şeyi, öncesindeki ve sonrasındaki saniyelerle saklar. Yeni kameralar böyle başlar.
- **Record all the time** her dakikayı saklar ve çok daha fazla yer kaplar.
- **Record on a schedule** yalnızca belirlediğiniz saatlerde kaydeder. {P}
- **Do not record** yalnızca canlı görüntüyü gösterir.
Olay kaydında güvenli seçim **Any movement** seçeneğidir. **Only when people or vehicles are seen** yerden kazandırır, ancak tanıma bazı şeyleri kaçırır ve kaydedilmeyen bir şey sonradan bulunamaz.
Hareket çok mu fazla, çok mu az? **Sensitivity to movement** değerini değiştirin. Öncesinde ve sonrasında kaç saniye saklanacağı **Settings**, **Movement** bölümündedir.

## space | Diskteki yer
**Settings**, **Where recordings go** bölümünde klasörü, kayıtların ne kadar yer kullanabileceğini ve ne kadarının hep boş kalacağını seçersiniz. Yaklaşık on dakikalık kayıttan sonra ProSight kaç gün sığacağını gösterir.
- Yer dolunca en eski kayıtlar silinir. Bunun yerine **Stop recording** seçebilirsiniz.
- Aboneliksiz kayıtlar 3 gün saklanır. Abonelikle süreyi siz seçer, birden çok disk ve kamera başına sınır kullanabilirsiniz. {P}
- Bir değişiklik kayıtları silecekse ProSight önce ne kadarının silineceğini söyler ve yanıtınızı bekler.
- Kayıtlar sıradan MP4 dosyalarıdır ve başlangıçta Videos\ProSight klasöründedir. Şifreli değildir: bilgisayar çalınabilirse BitLocker kullanın.

## playback | Kayıt bulma ve saklama
1. **Playback** sayfasını açıp günü ve kamerayı seçin. Abonelikle 4 kameraya kadar birlikte oynatılır. {P}
2. Bir ana gitmek için zaman çizelgesine tıklayın. Yakınlaştırmak için tekerleği kullanın. Renkler hareketi, kişileri, araçları ve hayvanları gösterir.
3. Bir bölüm seçmek için zaman çizelgesinde sürükleyin veya **Set start** ve **Set end** düğmelerini kullanın.
- **Protect** seçili kayıtların yer açmak için silinmesini önler.
- **Export clip** tam olarak seçtiğiniz bölümü tek bir MP4 dosyası olarak kaydeder. {P}
- **Download this file** kayıt dosyasının tamamını, **Save picture** ise tek bir kareyi kaydeder.
- **Delete** dosyaları bütün olarak siler, yani seçtiğinizden biraz fazlasını. ProSight önce sorar.
![playback] Zaman çizelgesiyle oynatma.

## events | Olaylar ve sorunlar
**Events** hareket eden şeyleri resimleriyle listeler. Kameraya, türe, kurala, güne ve saate göre arayın; oynatmak için olaya tıklayın.
**Problems** bölümünde bir kameranın ne zaman yanıt vermediğini, örtüldüğünü, çevrildiğini veya bulanıklaştığını, bir diskin ne zaman dolduğunu ve ProSight’ın ne zaman çalışmadığını 90 gün boyunca görürsünüz. Bir sorun başladığında bildirim de alırsınız.
Hareket bildirimleri **Settings**, **Movement** bölümünden açılır. {P}

## detect | Kişiler, araçlar ve hayvanlar
Bilgisayarınız bir şey hareket ettiğinde onları arar. Kamera ayarlarında neyin aranacağını ve **How sure it has to be** değerini seçersiniz: yüksek değer daha az hata, ama daha çok kaçırma demektir.
- **Settings**, **People, vehicles and animals** bölümünde işlemcinin ne kadarını kullanabileceğini belirlersiniz. Kayıt her zaman önce gelir.
- **More accurate** küçük veya uzaktaki şeyleri daha az kaçırır ve yaklaşık dört kat iş gerektirir. ProSight önce bilgisayarınızın ne yapabildiğini ölçer. {P}
- **Use the graphics chip** işlemcinin yükünü alır. Daha çok kamera kullanmanızı sağlamaz. {P}
- **Also note what the camera notices itself** kamera ONVIF üzerinden sunuyorsa kameranın kendi uyarılarını ekler.
Tanıma özellikle gece, yağmurda ve kalabalıkta hata yapar.

## rules | Güvenlik kuralları {P}
Kurallar görüntünün üzerine, kamera ayarlarındaki **Security rules** bölümünde çizilir.
1. **Draw:** yanından bir tür seçin.
2. Yerdeki alanın köşelerine veya çizginin iki ucuna tıklayın, ardından **Done** seçin.
3. Bir ad verin, kimin için ve ne zaman geçerli olduğunu seçin. **Save** ile bitirin.
- **Zone**: biri girer, çıkar veya içeridedir.
- **Line**: biri tek yönde veya iki yönde geçer.
- **Staying too long**: biri alanda belirlediğiniz saniyeden uzun kalır.
- **No parking zone**: bir araç orada belirlediğiniz dakikadan uzun durur.
- **Too many people**: aynı anda izin verdiğinizden çok kişi vardır.
![rules] Bir sokakta iki bölge; birinin günleri ve saatleri var.
Önemli olan ayakların veya tekerleklerin bulunduğu yerdir; bu yüzden alanları yere çizin. Kurallar bir kameranın ne gördüğünü bildirir. Alarm sistemi değildir ve neye izin verildiğini bilmez.

## count | Kişi sayma {P}
1. Kamera ayarlarında, **Security rules** bölümünde **Counting line** seçin ve girişi boydan boya kesecek şekilde çizin.
2. Hangi tarafın “içeri” olduğunu denetleyin. **Swap in and out** yönü çevirir.
3. Birkaç kapıdaki çizgilere aynı yer adını verin; sayıları toplanır.
4. Sayılar **Counting** sayfasında gün, hafta ve ay bazındadır. **Save as CSV** bunları dışa aktarır.
![counting] Sayım sayfası. Sayılar uydurmadır.
- Kamerayı kapının yanına veya üstüne yüksekçe, aşağı doğru eğik, çizginin iki tarafındaki kişileri görecek şekilde takın.
- İçerideki kişi sayısı bir tahmindir ve gün içinde sapar. **Correct** ile düzeltilir ve seçtiğiniz saatte yeniden 0’dan başlar.
- Tamamı izlenmeyen saatler işaretlenir. Yalnızca sayılar saklanır, görüntü saklanmaz.

## network | Evde telefondan izleme {P}
1. **Settings**, **Viewing on the home network** bölümünde **Add an admin, to begin with** seçin. Sonra izleyebilecek herkesi ad ve parolayla ekleyin. **Look only** olanlar hiçbir şeyi değiştiremez.
2. **Let other devices at home look** kutusunu işaretleyin. Windows güvenlik duvarını sorarsa Node.js ve mediamtx’e yalnızca özel ağlarda izin verin.
3. Orada gösterilen adresi telefonun tarayıcısına yazın. https:// ile başlar ve :47827 ile biter.
4. Sertifika bilgisayarınızda oluşturulduğu için tarayıcı ilk seferde uyarır. Parmak izini ProSight’takiyle karşılaştırın ve yalnızca aynıysa devam edin.
![phone] Telefon tarayıcısında canlı görüntü.
Bu yalnızca ev ağınızda çalışır. Bunun için yönlendiricinizde bağlantı noktası açmayın.

## copy | İkinci kopya {P}
**Settings**, **Second copy** bölümünde, bilgisayar çalınır veya diski bozulursa diye, olay içeren ve korunan kayıtlar başka bir diske veya ağ klasörüne kopyalanır. Klasörü, ne kadar yer kullanabileceğini ve neyin kopyalanacağını seçin.
Ağ klasörü parola istiyorsa onu Windows Gezgini’nde bir kez açın ve Windows’un hatırlamasına izin verin. Kopyalar şifreli değildir ve aslını sildiğinizde yerinde kalır.

## account | Hesap ve abonelik
İzlemek ve kaydetmek için hesap gerekmez. Android için ProSight’ta 28 Aralık 2026 tarihinden önce abone olduysanız bu abonelik bilgisayarda da geçerlidir: **Account** sayfasını açın ve aynı hesapla oturum açın. Bu tarihten itibaren alınan Android abonelikleri yalnızca telefonu kapsar. Pro’yu programda **Account** sayfasından da satın alabilirsiniz: yıllık olarak, bilgisayarınız ve Android telefonunuz için; ya da tek ödemeyle, yalnızca bilgisayarınız için. Fiyatı, varsa vergisiyle birlikte, ödemeden önce kendi para biriminizde görürsünüz. Telefonda Google ile oturum açıyorsanız **Sign in with Google** seçeneğini kullanın.
- Aboneliğin doğrulanması için bilgisayarın en az 14 günde bir internete bağlanması gerekir.
- Abonelik bitince kaydedilen her şey kalır; oynatılabilir ve indirilebilir.

## update | Güncelleme ve kaldırma
- Otomatik güncelleme yoktur. Yeni sürümü eskisinin üzerine kurun: ProSight önce kayıtlarını tamamlar; kameralar, ayarlar ve kayıtlar kalır.
- Windows’ta Ayarlar, Uygulamalar bölümünden kaldırın. Kayıtlar ve ayarlar diskte kalır; artık istemiyorsanız kendiniz silin. Ayarlar %LOCALAPPDATA%\EagleVision ProSight klasöründedir.

## help | Bir şey çalışmadığında
### Tarama kameramı bulmuyor
Kamerada ONVIF’i açın, bilgisayar ile kameranın aynı ağda olduğunu denetleyin. Misafir ağları cihazları birbirinden ayırır. Olmazsa **Connect by IP** veya **Enter RTSP URL** kullanın.
### Kamera parolayı kabul etmiyor
Gereken, kameranın kendi kullanıcı adı ve parolasıdır; çoğu zaman üreticinin uygulamasındakilerle aynı değildir. Bazı kameralar birkaç yanlış denemeden sonra bir süre kilitlenir: birkaç dakika bekleyin.
### Canlı görüntü takılıyor veya siyah kalıyor
O kamera için **Low quality** seçin. H.265 gönderiyorsa küçük akışını H.264 yapın.
### Çok fazla olay var
**Sensitivity to movement** değerini düşürün, yalnızca kişi ve araç arayın veya bir bölge çizin.
### Kişiler tanınmıyor
**Look for them when something moves** kutusunun işaretli olduğunu denetleyin. **Settings** Visual C++ çalışma zamanının eksik olduğunu söylüyorsa onu orada verilen Microsoft adresinden kurun ve ProSight’ı yeniden başlatın.
### Kayıtlar eksik
**Events**, **Problems** bölümüne bakın. Çoğu zaman bilgisayar uyku modundadır veya kameraya ulaşılamamıştır.
### Telefon sayfayı açamıyor
Telefon ve bilgisayar aynı ağda olmalı, güvenlik duvarı özel ağlarda Node.js’e izin vermelidir.
### Abonelik tanınmıyor
Bilgisayarda telefondakiyle aynı hesapla oturum açın, sonra **Account** sayfasında **Check again** seçin. 28 Aralık 2026 tarihinden itibaren alınan Android abonelikleri yalnızca telefonu kapsar.
### Hâlâ çalışmıyor
Kameranın modelini ve ne gördüğünüzü [support@dimitec.ca](mailto:support@dimitec.ca) adresine yazın. Günlük dosyası %LOCALAPPDATA%\EagleVision ProSight\prosight.log konumundadır. Kameralarınızın adlarını ve adreslerini içerebilir; göndermeden önce gözden geçirin.
