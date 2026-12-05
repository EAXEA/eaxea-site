export type ServicePage = {
  slug: string;
  /** short name for breadcrumbs */
  name: string;
  /** search-result title; the brand suffix is added later */
  seoTitle: string;
  seoDescription: string;
  title: string;
  intro: string;
  /** on /hizmetler: the situation in which this is the right service */
  when: string;
  /** on /hizmetler: what the service covers, in full sentences */
  pitch: string;
  figure: "web" | "shoot" | "edit";
  fits: { title: string; body: string }[];
  deliverables: { title: string; body: string }[];
  /** two tracks per step: what the client brings, what I do */
  steps: { title: string; client: string; me: string }[];
  faq: { q: string; a: string; link?: { label: string; href: string } }[];
  /** the only pointer to the portfolio; /work tells those stories */
  examples: { label: string; href: string }[];
};

// These pages describe the offer; /work shows the projects. Keep case stories
// and project images out of here. No price, delivery time or revision count
// appears until the owner provides one.
export const servicePages: ServicePage[] = [
  {
    slug: "web-tasarim",
    name: "Web tasarım",
    seoTitle: "Ankara Web Tasarım ve Geliştirme",
    seoDescription:
      "İşletmeniz için web sitesi tasarlar, kodlar ve yayına alırım. Neler teslim edildiğini, sizden ne gerektiğini ve sürecin nasıl ilerlediğini okuyun.",
    title: "Web tasarım ve geliştirme",
    intro:
      "Sitenizi tasarlar, yapay zeka araçlarıyla kodlar ve yayına alırım. Ankara'dayım, uzaktan da çalışırım. İlk görüşmeden yayına kadar muhatabınız benim.",
    when: "Siteniz yoksa ya da yenilenmesi gerekiyorsa",
    pitch:
      "Tek sayfalık tanıtımdan ödeme alan mağazaya kadar. Tasarımı yapar, siteyi kodlar, arama ayarlarıyla birlikte yayına alırım. İş büyürse projeye uygun bir yazılım ekibi kurarım.",
    figure: "web",
    fits: [
      {
        title: "Müşteri size ulaşsın istiyorsanız",
        body: "Tek sayfalık bir site yeterli olabilir. Ne yaptığınızı hemen anlatır, ziyaretçiyi telefona, WhatsApp'a ya da talep formuna götürür.",
      },
      {
        title: "Ürününüzü kendi sitenizden satmak istiyorsanız",
        body: "Ürün sayfaları, sepet, kartla ödeme, sipariş e-postaları ve siparişleri yönettiğiniz bir panel kurulur.",
      },
      {
        title: "Kurumunuzu ya da programınızı tanıtmak istiyorsanız",
        body: "Program, ekip, yayın ve galeri gibi bölümler tek yerde toplanır. Gerekirse site iki dilli hazırlanır.",
      },
    ],
    deliverables: [
      { title: "Tasarım", body: "Markanıza uygun renk, yazı ve sayfa düzeni. Telefon ve masaüstü görünümü birlikte tasarlanır." },
      { title: "Çalışan site", body: "Next.js ve TypeScript ile ya da iş sadeyse statik sayfa olarak kodlanır. Ödeme ve veri bağlantıları gerekiyorsa eklenir." },
      { title: "Arama ve paylaşım ayarları", body: "Sayfa başlıkları, açıklamalar, site haritası, yapılandırılmış veri ve paylaşım görselleri." },
      { title: "Hız ve erişilebilirlik", body: "Görseller küçültülür. Kontrast, klavye kullanımı ve form hataları kontrol edilir." },
      { title: "Yayına alma", body: "Site yayına alınır ve canlıda kontrol edilir. Yayın sonrası bakım ihtiyacını ayrıca konuşuruz." },
    ],
    steps: [
      { title: "Konuşuruz", client: "Siteden ne beklediğinizi ve beğendiğiniz örnekleri anlatırsınız.", me: "İhtiyacı netleştirir, kapsamı ve teklifi hazırlarım." },
      { title: "Tasarlarım", client: "Logo, metin ve fotoğraflarınızı paylaşırsınız.", me: "Önce sayfa iskeletini, sonra görsel dili hazırlarım." },
      { title: "Kodlarım", client: "Çalışan siteyi inceleyip görüşünüzü söylersiniz.", me: "Tasarımı siteye çevirir, telefonda ve masaüstünde denerim." },
      { title: "Yayına alırım", client: "Son onayı verirsiniz.", me: "Siteyi alan adınızda yayına alır, canlıda kontrol ederim." },
    ],
    faq: [
      {
        q: "Web sitesi fiyatı neye göre belirleniyor?",
        a: "Sayfa sayısına, içeriğin hazır olup olmadığına ve ödeme, dil ya da yönetim paneli gibi ihtiyaçlara göre değişir. Teklifi projenizi dinledikten sonra hazırlarım.",
      },
      {
        q: "Kodu kim yazıyor?",
        a: "Tasarımı ben yaparım, kodu Claude ve ChatGPT ile birlikte yazarım. Test etmek, yayına almak ve teslim etmek benim sorumluluğumda. İş tek kişiyi aşıyorsa projeye uygun geliştiricilerden bir ekip kurarım, muhatabınız yine ben olurum.",
      },
      {
        q: "Her iş için özel kod gerekir mi?",
        a: "Hayır. İhtiyaç sade bir tanıtım sitesiyse hazır bir araç yetebilir. Böyle bir durumda bunu baştan söylerim.",
      },
      {
        q: "Ankara dışından çalışabilir miyiz?",
        a: "Evet. Web işinin tamamını uzaktan yürütebiliriz.",
      },
      {
        q: "Ödeme alan bir site kurabilir misiniz?",
        a: "Evet. Maiamari için sepet, iyzico ile kartla ödeme, sipariş e-postaları ve yönetim paneli olan bir mağaza kurdum. Veritabanı yedeği her gün geri yükleme testinden geçiyor.",
      },
      {
        q: "İki dilli site yapıyor musunuz?",
        a: "Evet. İklim için Öğret sitesini Türkçe ve İngilizce, açık ve koyu modla kurdum. İkinci dilin metnini ben hazırlarım, siz onaylarsınız.",
      },
      {
        q: "Sitenin hızlı açıldığını nasıl anlarım?",
        a: "Yayından sonra canlı sitede ölçerim. Fixgo ilk ziyarette, masaüstü ölçümde 0,9 saniyenin altında açılıyor. Ölçümü en iyi denemeden değil, ilk ziyaretten alırım.",
      },
      {
        q: "Alan adı ve barındırma kimin adına olur?",
        a: "Projeye göre değişir. Hangi hesabın kimde olacağını iş başlamadan konuşuruz.",
      },
    ],
    examples: [
      { label: "Maiamari", href: "/work/maiamari-studio" },
      { label: "Fixgo", href: "/work/fixgo" },
      { label: "İklim için Öğret", href: "/work/iklim-icin-ogret" },
    ],
  },
  {
    slug: "sosyal-medya-video",
    name: "Sosyal medya videosu",
    seoTitle: "Sosyal Medya Video Çekimi, Ankara",
    seoDescription:
      "Ankara'da sosyal medya videosu: çekim planı, çekim yönetimi, reels, tanıtım filmi ve reklam kurgusu. Pakette ne olduğunu ve süreci okuyun.",
    title: "Sosyal medya video paketi",
    intro:
      "Çekimi planlar ve yönetir, görüntülerden reels, tanıtım filmi ve reklam çıkarırım. Çekim gereken işte kamera ekibini ben kurarım.",
    when: "Videoya ihtiyacınız varsa ve çekim de yapılacaksa",
    pitch:
      "Çekimi planlar, ekibi kurar ve yönetirim. Aynı çekimden yatay tanıtım filmi, dikey reels ve reklam sürümleri çıkarırım.",
    figure: "shoot",
    fits: [
      {
        title: "Mekanınızı ve işinizi göstermek istiyorsanız",
        body: "Gün içinde gerçekten olan biteni çekeriz. Videolar telefonda izlenecek kadraj ve ritimle hazırlanır.",
      },
      {
        title: "Tek çekimden birden çok video istiyorsanız",
        body: "Reels, tanıtım filmi ve reklam aynı çekimden çıkabilir. Bunun için hangi videoların gerektiğini çekimden önce belirleriz.",
      },
      {
        title: "Anlatacağınız şey kameraya uygun değilse",
        body: "Veri ve bilgi içerikli videolar çekim yapılmadan, yazı ve hareketli grafikle de hazırlanabilir.",
      },
    ],
    deliverables: [
      { title: "Çekim planı ve yönetimi", body: "Ne çekileceğini baştan yazar, çekim günü yönetirim." },
      { title: "Reels", body: "Dikey, kısa videolar. Yazılar Instagram'ın güvenli alanına yerleşir." },
      { title: "Tanıtım filmi ya da kısa film", body: "İşinizi bir hikaye gibi anlatan daha uzun kurgu." },
      { title: "Reklam videoları", body: "Aynı çekimden, farklı açılış ve sürelerle hazırlanan reklam sürümleri." },
      { title: "Renk düzenleme", body: "Görüntüleri aynı renk diline getiririm. Bu aşamada yapay zeka destekli araçlardan da yararlanırım." },
      { title: "Müzik ve ritim", body: "Müziği videonun temposuna göre seçerim. İsterseniz kesimleri müziğin BPM'ine oturtur, ritmik bir montaj yaparım. Kullanım lisansını videonun yayınlanacağı yere göre belirleriz." },
    ],
    steps: [
      { title: "Planlarız", client: "Videoların amacını ve nerede yayınlanacağını anlatırsınız.", me: "Çekim planını, video listesini ve teklifi hazırlarım." },
      { title: "Çekeriz", client: "Mekanı hazırlar, görünecek kişilerin izinlerini alırsınız.", me: "Çekimi yönetirim. Gerekirse ekibe bir kamera operatörü katılır." },
      { title: "Kurgularım", client: "Ekranda geçecek tarih, saat ve bilgileri teyit edersiniz.", me: "Görüntüleri tarar, uygun planları seçer ve videoları kurgularım." },
      { title: "Teslim ederim", client: "Videoları izleyip onaylarsınız.", me: "Dosyaları paylaşıma hazır biçimde teslim ederim." },
    ],
    faq: [
      {
        q: "Fiyatı ne belirliyor?",
        a: "En çok çekim günü sayısı, ekip ve ekipman ihtiyacı ve teslim edilecek video sayısı. Bunları ilk görüşmede netleştirir, teklifi kalem kalem hazırlarım.",
      },
      {
        q: "Bir çekim gününden kaç video çıkar?",
        a: "Mekana, plana ve videoların türüne bağlı. Çekimden önce video listesini birlikte yazarız, böylece çekim günü neyin kaydedileceği belli olur.",
      },
      {
        q: "Videoları yapay zeka mı yapıyor?",
        a: "Hayır. Çekim gerçek, kurgu kararları bana ait. Yapay zekayı kesim listesi hazırlamak ve renk düzenlemek gibi işi hızlandırdığı yerlerde kullanırım. Gerektiğinde kurguyu Premiere Pro'da elle yaparım.",
      },
      {
        q: "Müzikte telif sorunu yaşar mıyım?",
        a: "Müziği yayın yerine göre seçerim. Örneğin Meta Ses Koleksiyonu'ndan alınan bir parçayı yalnız Instagram ve Facebook için kullanırım. Video YouTube'da ya da web sitenizde de yayınlanacaksa bunu baştan söyleyin, ona uygun lisanslı müzik seçelim.",
      },
      {
        q: "Çekimde müşterilerimiz ya da çocuklar varsa?",
        a: "Kimin görünebileceğini çekimden önce belirleriz. Görünmemesi gereken kişilerin olduğu planları kurguya almam.",
      },
      {
        q: "Çekim günü nasıl geçer?",
        a: "Önceden yazdığımız video listesine göre ilerleriz. Çankaya Yıldızlar'da dersleri kamera ve telefonla iki açıdan kaydettik. İki çekim gününden 472 klip çıktı.",
      },
      {
        q: "Ekrandaki bilgileri kim kontrol ediyor?",
        a: "Tarih, saat ve yaş gibi bilgileri yalnız sizin onayladığınız metinden alırım. Teslimden önce yazıları sizinle bir kez daha karşılaştırırım.",
      },
      {
        q: "Teslimde neler var?",
        a: "Paylaşıma hazır video dosyaları. Çankaya Yıldızlar paketinde 15 video, bir kapanış kartı ve kullanım kılavuzu vardı.",
      },
      {
        q: "Hangi ekipmanla çekiyorsunuz?",
        a: "Ekipmanı çekimin ihtiyacına göre belirleriz. Çankaya Yıldızlar Canon EOS R6 ve iPhone ile çekildi.",
      },
    ],
    examples: [
      { label: "Çankaya Yıldızlar", href: "/work/cankaya-yildizlar" },
      { label: "aynen.", href: "/work/ayneninen" },
    ],
  },
  {
    slug: "video-kurgu",
    name: "Video kurgu",
    seoTitle: "Video Kurgu ve Montaj Hizmeti",
    seoDescription:
      "Çekiminiz hazırsa kurgusunu ve montajını yaparım: tanıtım filmi, reels, shorts ve belgesel. Sizden ne gerektiğini ve sürecin nasıl ilerlediğini okuyun.",
    title: "Video kurgu ve montaj",
    intro:
      "Çekiminiz hazır ama videonuz yoksa buradan başlayalım. Görüntülerinizi tarar, tanıtım filmi, reels, shorts ya da belgesel olarak kurgularım.",
    when: "Çekiminiz hazırsa ve yalnız kurgu gerekiyorsa",
    pitch:
      "Görüntülerinizi Premiere Pro'da kurgularım. Kesimleri müziğin temposuna oturtur, renk düzenlemesini yapar, her mecra için ayrı sürüm hazırlarım.",
    figure: "edit",
    fits: [
      {
        title: "Elinizde kullanılmayan görüntüler varsa",
        body: "Etkinlik, eğitim ya da tanıtım çekimlerinizi tarar, içinden çıkabilecek videoları birlikte belirleriz.",
      },
      {
        title: "Yapım şirketiyseniz ve kurgucu arıyorsanız",
        body: "Çekimi siz yaparsınız, kurgu masası bende olur. Belgesel, kurumsal video ve tanıtım filmi kurgusunda çalıştım.",
      },
      {
        title: "Uzun videonuzdan kısa videolar istiyorsanız",
        body: "Yatay bir filmi dikeye çevirmek yalnız kırpmak değildir. Kadrajı ve ritmi telefonda izlenecek şekilde yeniden kurarım.",
      },
    ],
    deliverables: [
      { title: "Görüntü taraması", body: "Arşivi izler, kullanılabilir planları seçerim." },
      { title: "Yatay kurgu", body: "Tanıtım filmi, kurumsal video ya da belgesel." },
      { title: "Dikey kurgu", body: "Reels ve Shorts için ayrı kadraj ve ritim." },
      { title: "Müzik ve ritim", body: "Kesimleri müziğin BPM'ine oturtan ritmik montaj ya da anlatının öne çıktığı sakin bir akış." },
      { title: "Renk düzenleme", body: "Farklı kamera ve ışıkla çekilmiş planları birbirine yaklaştırırım. Yapay zeka destekli araçlardan da yararlanırım." },
      { title: "Yazı ve logo", body: "Ekran yazıları, açılış ve kapanış." },
      { title: "3D animasyon ve overlay", body: "Gerektiğinde Claude ile Blender üzerinde, yapay zeka destekli olarak hazırlarım." },
    ],
    steps: [
      { title: "Konuşuruz", client: "Elinizde ne olduğunu ve videoyu nerede kullanacağınızı anlatırsınız.", me: "Kaç video ve hangi formatların çıkabileceğini değerlendiririm." },
      { title: "Tararım", client: "Ham görüntüleri, logoyu ve varsa metinleri gönderirsiniz.", me: "Arşivi izler, anlatıyı taşıyacak planları seçerim." },
      { title: "Kurgularım", client: "Kurguyu izleyip görüşünüzü söylersiniz.", me: "Akışı kurar, her format için ayrı sürüm hazırlarım." },
      { title: "Teslim ederim", client: "Son onayı verirsiniz.", me: "Videoları kullanılacakları formatlarda teslim ederim." },
    ],
    faq: [
      {
        q: "Başkasının çektiği görüntüyü kurgular mısınız?",
        a: "Evet, bu hizmet tam olarak bunun için. Önce görüntülere bakar, hangi videoların çıkabileceğini ve eksik kalan planları size söylerim.",
      },
      {
        q: "Kurguyu siz mi yapıyorsunuz, yapay zeka mı?",
        a: "Ben yapıyorum. Yapay zeka araçlarından önce de Premiere Pro'da kurgu yapıyordum. Bugün bu araçları tarama, kesim listesi ve renk gibi adımlarda kullanıyorum, son karar ve ince iş bende.",
      },
      {
        q: "Müziğe göre ritmik montaj yapar mısınız?",
        a: "Evet. Parçanın BPM'ini çıkarır, kesimleri ve hareketleri vuruşlara oturturum. Elinizde belirli bir parça varsa kullanım hakkını baştan kontrol ederiz.",
      },
      {
        q: "Renk düzenleme yapıyor musunuz?",
        a: "Evet, yapay zeka destekli araçlarla yapıyorum. Sonuç, görüntünün nasıl kaydedildiğine bağlıdır. Kaynak dosyaları görünce neyin düzelebileceğini söylerim.",
      },
      {
        q: "Fiyatı ne belirliyor?",
        a: "Ham görüntünün süresi, istenen video sayısı ve hareketli grafik ihtiyacı. Görüntülere baktıktan sonra teklif hazırlarım.",
      },
      {
        q: "Tek çekimden kaç format çıkar?",
        a: "Arşive göre değişir. Ankara Montessori Akademi işinde aynı çekimden tanıtım filmi, Instagram Reels ve YouTube Shorts sürümlerini ayrı ayrı kurguladım.",
      },
      {
        q: "Görünmemesi gereken kişiler varsa?",
        a: "Taramada bu planları ayırır, kurguya almam. Çocukların olduğu işlerde yüzlerin görünüp görünmeyeceğini baştan kararlaştırırız.",
      },
      {
        q: "Görüntüleri nasıl göndereyim?",
        a: "Ham dosyaları sıkıştırmadan, bulut klasörü ya da harici diskle gönderin. WhatsApp görüntünün kalitesini düşürür.",
      },
      {
        q: "Çekim de gerekirse?",
        a: "Çekimi planlar ve yönetirim. Eksik birkaç plan için de, baştan bir çekim için de konuşabiliriz.",
        link: { label: "Sosyal medya video paketini okuyun", href: "/hizmetler/sosyal-medya-video" },
      },
    ],
    examples: [
      { label: "Ankara Montessori Akademi", href: "/work/ankara-montessori-akademi" },
      { label: "Ekran geçmişim", href: "/hakkimda" },
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
