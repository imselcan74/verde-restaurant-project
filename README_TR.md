# VERDE – From Nature to Table
## Proje teslim paketi ve Türkçe kullanım kılavuzu

Bu klasörde hocanızın istediği iki ayrı HTML projesi bulunur:

1. `index.html` — müşterilere yönelik restoran web sitesi.
2. `dashboard.html` — restoran servis yönetim paneli.

### Bilgisayarda nasıl açılır?
1. ZIP dosyasını bilgisayarınıza çıkarın.
2. `index.html` dosyasına çift tıklayın. Restoran sitesi tarayıcıda açılır.
3. Yönetim panelini açmak için sitenin altındaki **Staff access** bağlantısına tıklayın veya `dashboard.html` dosyasını açın.
4. Panelde **+ New order** ile sipariş ekleyin.
5. Masa kutularına tıklayarak masaları boş/dolu olarak değiştirin.
6. Sipariş satırındaki **Complete** düğmesiyle siparişi tamamlayın.

### Önemli teknik notlar
- Proje HTML, CSS ve JavaScript ile hazırlanmıştır.
- Yönetim panelindeki sipariş ve masa verileri tarayıcının `localStorage` alanında saklanır. Aynı tarayıcı ve cihazda tekrar açıldığında korunur.
- Bu sürüm tek cihazda çalışan bir ön yüz prototipidir. Birden fazla cihazdan eşzamanlı kullanım, gerçek rezervasyon bildirimi, kullanıcı girişi ve güvenli sunucu veritabanı için Firebase veya başka bir backend entegrasyonu gerekir.
- Menü fotoğrafları Unsplash üzerinden yüklenir; görsellerin görünmesi için internet bağlantısı gerekir.
- Restoranın adresi, telefon numarası, e-posta, kapasite, personel ve fiyatlar proje için örnek olarak hazırlanmıştır. Gerçek bilgi olarak sunulmamalıdır.
- Rezervasyon formu gönderileri sadece aynı tarayıcıdaki `localStorage` alanına kaydedilir; gerçek rezervasyon oluşturmaz.

### Dosya yapısı
- `index.html` — ana restoran sitesi
- `styles.css` — ana sitenin tasarımı
- `app.js` — mobil menü ve demo rezervasyon formu
- `dashboard.html` — servis yönetim paneli
- `dashboard.css` — yönetim paneli tasarımı
- `dashboard.js` — masa, sipariş ve istatistik işlemleri
- `README_TR.md` — bu kılavuz

### GitHub'a yükleme
1. GitHub'da yeni bir repository oluşturun. Örnek isim: `verde-restaurant-project`.
2. Repository görünürlüğünü hocanızın istediği şekilde ayarlayın.
3. Bu klasördeki tüm dosyaları repository'ye yükleyin.
4. Tek kişilik çalıştığınız için grup işbirlikçisi ekleme şartı sizin için uygulanmayabilir; hocanızdan tek kişilik grup için nasıl işlem istediğini teyit edin.
5. Web sitesini yayınlamak için repository ayarlarından **Pages** bölümünü açın, `Deploy from a branch` seçin, `main` ve `/ (root)` seçip kaydedin.
6. Yayınlanan site adresini teslim edin. Yönetim paneli de aynı yayın adresinde `/dashboard.html` yoluyla açılır.

### Benzerlik raporu
İki HTML dosyasının benzerlik oranını otomatik olarak garanti etmek mümkün değildir. İki dosya farklı amaçlar için yazılmıştır; yine de hocanızın istediği araca göre rapor alın ve sonucu teslimden önce kontrol edin.
