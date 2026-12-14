export type Metric = { label: string; value: string };

export type CaseStudy = {
  slug: string;
  title: string;
  /** "en" when the brand is spelled with a dotless capital I (FIXGO, MAIAMARI) */
  titleLang?: "en";
  client: string;
  category: string;
  year: string;
  role: string[];
  stack: string[];
  url?: string;
  /** button text for url when it is not a website, e.g. an Instagram account */
  urlLabel?: string;
  /** live status shown as a badge — e.g. "Yayında", "Konsept", "Tasarım aşamasında" */
  status: string;
  /** completion state — "done" = iş bitti/teslim edildi, "ongoing" = iş sürüyor */
  phase: "done" | "ongoing" | "paused" | "archived";
  /** false keeps the case routable but out of the showcase and the sitemap */
  listed?: boolean;
  /** search-result title; falls back to title. The brand suffix is added later */
  seoTitle?: string;
  /** search-result snippet; falls back to summary */
  seoDescription?: string;
  /** one-line teaser for cards */
  summary: string;
  /** opening paragraph on the case page */
  intro: string;
  challenge: string;
  approach: string[];
  outcome: string[];
  metrics: Metric[];
  /** hex used to theme the card + scene accent */
  accent: string;
  featured?: boolean;
  /** slug of the /hizmetler page this case is an example of; must match
   *  that page's examples list */
  service?: "web-tasarim" | "sosyal-medya-video" | "video-kurgu";
  /** true when a real showcase video/poster exists at /showcase/{slug}.*;
   *  when false the cards fall back to a branded GradientCover. */
  media?: boolean;
  /** true when a desktop capture exists at /showcase/{slug}-wide.webp;
   *  enables the desktop+phone duo on the case cover. */
  mediaWide?: boolean;
};

// Ordered proof-first, web and video alternating: the showcase must not read
// as a code portfolio with films as an afterthought. Concept work trails.
export const work: CaseStudy[] = [
  {
    slug: "maiamari-studio",
    service: "web-tasarim",
    title: "Maiamari Studio",
    titleLang: "en",
    seoTitle: "Maiamari: E-ticaret Sitesi",
    client: "Maiamari Baskı Atölyesi",
    category: "Brand Site · E-Commerce",
    year: "2026",
    role: ["Art Direction", "Design", "Full-Stack"],
    stack: ["Next.js 16", "Tailwind 4", "Supabase + Drizzle", "iyzico", "Vercel"],
    url: "https://www.maiamari.art",
    status: "Yayında",
    phase: "ongoing",
    summary:
      "Bir baskı atölyesini tutarlı bir markaya, sonra kendi mağazasına çevirdik.",
    intro:
      "Maiamari, fiziksel baskı işini dijitalde de hissettirmek isteyen bir atölye. İlk faz atölyenin estetik dünyasını bir sanat galerisi gibi gezdirmekti; ikinci fazda sitenin üstüne sepetten iyzico ödemesine ve yönetim paneline kadar kendi e-ticaret altyapısını kurduk.",
    challenge:
      "El emeği bir zanaatı, ucuz görünmeden ve karmaşıklaşmadan dijitale taşımak. Görsel ağırlıklı ama hızlı ve SEO dostu bir site; üstüne komisyoncu platformlara bağımlı olmayan bir satış kanalı gerekiyordu.",
    approach: [
      "Editorial grid ve geniş beyaz alanlarla galeri ritmi kurdum",
      "next/og ile dinamik, markaya özel paylaşım görselleri ürettim",
      "Tailwind 4 token mimarisiyle tutarlı bir tipografi sistemi tasarladım",
      "Sepet, iyzico checkout, sipariş e-postaları ve admin paneliyle tam e-ticaret katmanını ekledim",
      "RLS, bcrypt ve OWASP denetimleriyle güvenliği baştan kurdum",
      "Bekleyen siparişi iyzico'ya sorup uzlaştıran panel düğmesi ve her gün geri yükleme testinden geçen veritabanı yedeği ekledim",
      "Hazır eklenti kullanmadan, kendi sözlüğü ve tek bir TR-EN adres tablosuyla siteye İngilizce sürüm ekledim. Ürün, eser ve atölye metinleri çevrildi, iki dil arama motorlarına ayrı ayrı tanıtılıyor",
    ],
    outcome: [
      "Atölyenin premium algısını yansıtan tutarlı bir marka dili",
      "Aracısız satış yapan, kendi yönetim paneline sahip bir mağaza",
      "Yurt dışından gelen ziyaretçiye de hitap eden Türkçe ve İngilizce iki dilli site",
      "Paylaşıldığında öne çıkan otomatik OG görselleri",
    ],
    metrics: [
      { label: "İlk katalogda eser", value: "56" },
      { label: "Sürüm", value: "v2.4" },
      { label: "Görsel boyutu (kaynağa göre)", value: "↓84%" },
    ],
    accent: "#FD755B",
    featured: true,
    media: true,
    mediaWide: true,
  },
  {
    // Children appear in the source footage. The showcase clip is cut from
    // hands-only shots and carries no audio (the reels' music is licensed for
    // Instagram/Facebook only). Keep both rules if the media is ever redone.
    slug: "cankaya-yildizlar",
    service: "sosyal-medya-video",
    title: "Çankaya Yıldızlar",
    seoTitle: "Çankaya Yıldızlar: Sosyal Medya Paketi",
    client: "Özel Çankaya Yıldızlar Çocuk Etkinlik ve Oyun Evi",
    category: "Social Media · Video Package",
    year: "2026",
    role: ["Direction", "Editing", "AI Workflow"],
    stack: ["Canon EOS R6", "iPhone", "Yapay zeka destekli kurgu", "ffmpeg"],
    url: "https://www.instagram.com/ozelcankayayildizlar/reel/DfNoc_kuaBx/",
    urlLabel: "Kurumun hesabında izle",
    status: "Teslim edildi · Instagram'da yayında",
    phase: "done",
    summary:
      "Bir çocuk oyun evi için uçtan uca sosyal medya paketi: çekimden reels'e, kısa filmden reklama.",
    intro:
      "Özel Çankaya Yıldızlar, Ankara'da çocuklar için etkinlik grupları ve atölyeler düzenleyen bir oyun evi. Instagram için uçtan uca bir sosyal medya paketi ürettik: çekim, 30 saniyelik reels serisi, bir İngilizce atölyesini hikaye gibi anlatan kısa film ve reklam videoları. Çekimi ben yönettim. Kamerada ekibe katılan bir operatör vardı.",
    challenge:
      "Çocuklarla dolu, akan bir günü sahneye dönüştürmeden yakalamak. Görüntüde veli yüzü olmamalıydı. Ekrandaki her gün, saat ve yaş bilgisi de kurumun teyit ettiği metne dayanmalıydı.",
    approach: [
      "Çekim planını kurdum ve çekimi yönettim. Dersleri kamera ve telefonla iki açıdan kaydettik",
      "İki çekim gününün 472 klibini tek tek taradım. Veli yüzü görünen planları kurgunun dışında tuttum",
      "Reklam videolarını yapay zeka ile kurguladım: plan listesi ve kesimler koddan üretiliyor, her yeni sürüm bir öncekiyle kare ve ses bazında karşılaştırılıyor",
      "Ekran yazılarını Instagram'ın güvenli alanına yerleştirdim. Bilgileri yalnız kurumun onayladığı metinden aldım",
      "Müziği Meta Ses Koleksiyonu'ndan, Instagram ve Facebook lisansıyla seçtim",
    ],
    outcome: [
      "Kurum paketi 17 Kasım 2026'da teslim edildi: 15 video, kapanış kartı ve kullanım kılavuzu. İlk reels 1 Kasım'da kurumun hesabında yayımlandı",
      "Altı reels'lik seri, kurum tanıtım filmi, genel ve İngilizce reklamlar pakette. İngilizce atölyesi öğretmenine ayrı bir paket hazırlandı",
      "İngilizce atölyesi kısa filmi öğretmenin onayından geçti",
      "Tanıtım filmi ve reklamlar aynı görüntü arşivinden, yeni çekim yapılmadan üretildi",
    ],
    metrics: [
      { label: "Teslim edilen video", value: "15" },
      { label: "Taranan klip", value: "472" },
      { label: "Kısa film", value: "2:48" },
    ],
    accent: "#F5C542",
    featured: true,
    media: true,
  },
  {
    slug: "iklim-icin-ogret",
    service: "web-tasarim",
    title: "İklim için Öğret",
    seoTitle: "İklim için Öğret: İki Dilli Web Sitesi",
    client: "İklim için Değişen ve Dönüştüren Öğretmenler",
    category: "Website · Education",
    year: "2026",
    role: ["Design", "Front-End"],
    stack: ["Statik tek sayfa", "TR / EN", "Vercel"],
    url: "https://www.iklimicinogret.org",
    status: "Yayında",
    phase: "done",
    summary:
      "İklim için değişen öğretmenler için bir mesleki gelişim programının iki dilli web sitesi.",
    intro:
      "İklim için Değişen ve Dönüştüren Öğretmenler, ODTÜ Eğitim Fakültesi Matematik ve Fen Bilimleri Eğitimi Bölümü'nde yürütülen ve BAP Tez-D kapsamında desteklenen bir doktora tez çalışması. Ankara'da görev yapan ortaokul öğretmenleriyle birlikte tasarlanan bir hizmet içi mesleki gelişim programı. Programın tanıtımı, ekibi ve çıktıları için kendi alan adında bir dijital ev gerekiyordu.",
    challenge:
      "Akademik bir projeyi hem öğretmenlerin hem de araştırma çevresinin rahatça okuyacağı tek bir sayfaya sığdırmak. Etik kurul onayı ve Millî Eğitim Bakanlığı uygulama izni gibi resmi bilgiler görünür olmalıydı. Program sürerken yeni çıktılar ve fotoğraflar eklenecekti, sayfa buna şimdiden yer açmalıydı. Bütün içerik Türkçe ve İngilizce sunulacaktı.",
    approach: [
      "Sayfayı sekiz bölüme ayırdım: giriş, proje hakkında, amaç, program akışı, çıktılar, ekip, galeri ve iletişim",
      "Etik kurul onayı ve Bakanlık uygulama izninin numarası ilk ekranda, girişin hemen altında yer alıyor",
      "Çıktılar bölümünde öğretmen el kitapçığının önizleme PDF'i indirilebiliyor. Henüz hazır olmayan el kitabı, sınıf içi uygulama örnekleri ve araştırma raporları için yer şimdiden ayrıldı",
      "Ekip bölümünde yürütücüyü, araştırmacıyı ve konuk eğitmenleri kısa özgeçmişleriyle tanıttım",
      "Sayfayı Türkçe ve İngilizce kurdum, açık ve koyu mod ekledim. Üst menü iki dilde ve iki temada aynı yerde duruyor",
      "Galeriyi tam ekran açılan 22 fotoğraflık bir slayta çevirdim. Ayrı bir görüntüleme kütüphanesini kaldırıp galeriyi tek kütüphaneyle çalıştırdım",
      "Yazı tipi geç yüklendiğinde sayfanın kaymasını engelledim",
      "Kodlamada yapay zeka araçlarından (Claude, ChatGPT) yararlandım",
    ],
    outcome: [
      "Programın kendi alan adındaki tek dijital merkezi",
      "İlk sürümden iki dilli tam sürüme bir ayda geçildi (Mayıs-Haziran 2026)",
      "Yayından sonra da kurumun istekleri doğrultusunda güncelleniyor",
      "Erişilebilir, mobil uyumlu ve sunucu gerektirmeyen, bakımı kolay statik yapı",
    ],
    metrics: [
      { label: "Dil (TR, EN)", value: "2" },
      { label: "Bölüm", value: "8" },
      { label: "Galerideki fotoğraf", value: "22" },
    ],
    accent: "#54A8C6",
    featured: true,
    media: true,
    mediaWide: true,
  },
  {
    // Same rule as cankaya-yildizlar: the card clip uses only classroom and
    // material shots (no children), and it is silent.
    slug: "ankara-montessori-akademi",
    service: "video-kurgu",
    title: "Ankara Montessori Akademi",
    seoTitle: "Montessori Akademi: Tanıtım Filmi Kurgusu",
    client: "Ankara Montessori Akademi Anaokulu · Ancyra Production yapımı",
    category: "Brand Film · Reels · Shorts",
    year: "2024",
    role: ["Editing", "Montage"],
    stack: ["Tanıtım filmi", "Instagram Reels", "YouTube Shorts"],
    url: "https://www.instagram.com/reel/C7LpizTIM2M/",
    urlLabel: "Reels'i izle",
    status: "Instagram'da yayında",
    phase: "done",
    summary:
      "Bir Montessori anaokulu için tanıtım filmi, reels ve shorts kurgusu. Ancyra Production yapımı.",
    intro:
      "Ankara Montessori Akademi, Montessori yöntemiyle eğitim veren bir anaokulu. Ancyra Production'ın üstlendiği bu işte tanıtım filmi, Instagram Reels ve YouTube Shorts için kurgu ve montajı ben yaptım. Çekim ekipteki başka bir arkadaşa aitti.",
    challenge:
      "Aynı çekim arşivinden üç ayrı format çıkarmak: bir tanıtım filmi ve telefonda hızlı akan dikey kurgular. Her biri okulun gününü, sınıflarını ve materyallerini kendi süresi içinde anlatmalıydı.",
    approach: [
      "Çekim arşivini taradım ve okulun bir gününü kapıdan girişten sınıfa, bahçeye ve materyal raflarına uzanan bir akışa dizdim",
      "Dikey kurgularda kadrajı ve ritmi telefonda izlenecek şekilde kurdum",
      "Tanıtım filmi, reels ve shorts sürümlerini aynı malzemeden ayrı ayrı kurguladım",
      "Açılış ve kapanışı okulun logosuyla bağladım",
    ],
    outcome: [
      "Reels okulun Instagram hesabında Mayıs 2024'te yayımlandı",
      "Shorts sürümleri YouTube'da yayımlandı",
      "Tek çekimden üç formatlık bir içerik paketi çıktı",
    ],
    metrics: [
      { label: "Teslim formatı", value: "3" },
      { label: "Yapım", value: "Ancyra" },
    ],
    accent: "#5B8DEF",
    featured: true,
    media: true,
  },
  {
    slug: "fixgo",
    service: "web-tasarim",
    title: "Fixgo",
    titleLang: "en",
    seoTitle: "Fixgo: Mobil Öncelikli Landing Page",
    client: "Fixgo Teknik Servis & Kurye",
    category: "Landing · Conversion",
    year: "2026",
    role: ["Design", "Full-Stack", "SEO & A11y"],
    stack: ["Next.js 16", "Tailwind 4", "shadcn/ui", "Framer Motion"],
    url: "https://fixgo.vip",
    status: "Yayında",
    phase: "ongoing",
    summary:
      "Kapıdan kapıya cihaz tamiri için dönüşüm odaklı, mobil öncelikli bir landing.",
    intro:
      "Fixgo, Ankara'da cihazları adresten alıp teknik servise ulaştıran bir girişim. Site tek bir işe odaklanıyor: ziyaretçiyi aramaya ya da WhatsApp'a en kısa yoldan taşımak.",
    challenge:
      "Güvensizliğin norm olduğu bir sektörde ilk saniyede güven kurmak; mobil trafiğin domine ettiği bir kitlede dönüşüm sürtünmesini sıfıra indirmek.",
    approach: [
      "Tüm metin, iletişim ve CTA verisini tek içerik kaynağında topladım; işletme bilgisi tek dosyadan güncelleniyor",
      "Glassmorphism'i kurala bağladım: cam etkisi sadece hero, navbar ve güven rozetlerinde",
      "Mobilde sabit alt çubukta tek birincil çağrıyı (Talep oluştur) öne çıkardım. Ara ve WhatsApp her ekranda tek dokunuş uzakta, ikincil olarak duruyor",
      "Prelaunch denetimiyle kontrastı AA'ya çektim; skip-link, form hatalarında odak yönetimi ekledim",
    ],
    outcome: [
      "İlk ziyarette 0,9 sn altında açılan, kaymayan bir sayfa",
      "JSON-LD, sitemap ve markalı OG görselleriyle tam SEO paketi",
      "9 bölümlük, talep formuna akan dönüşüm kurgusu",
    ],
    // Ölçüm 17.09.2026, canlı fixgo.vip, masaüstü Chrome / geniş bant, üç koşu:
    // soğuk 888ms, önbellek atlatılmış 700ms, sıcak 180ms. CLS üçünde de 0.0019.
    // Vitrine en iyi koşu değil, ilk ziyaret değeri yazılır.
    metrics: [
      { label: "LCP (ilk ziyaret, masaüstü lab)", value: "0,9s" },
      { label: "CLS (üç koşu)", value: "0,002" },
      { label: "Kurgu", value: "9 bölüm" },
    ],
    accent: "#ACE9FF",
    featured: true,
    media: true,
    mediaWide: true,
  },
  {
    slug: "ayneninen",
    service: "sosyal-medya-video",
    title: "aynen.",
    client: "Kendi içerik markam · @ayneninen",
    category: "Data Brand · Content Engine",
    year: "2026",
    role: ["Design", "Data", "Motion"],
    stack: ["Node.js render motoru", "Playwright", "ffmpeg", "Fraunces + Plex Mono"],
    url: "https://www.instagram.com/ayneninen/",
    urlLabel: "Instagram'da gör",
    status: "Instagram'da yayında",
    phase: "ongoing",
    summary:
      "Instagram için Türkçe bir veri gazetesi: her kart ve reel koddan render ediliyor.",
    intro:
      "aynen., ekonomiden coğrafyaya kaynak atıflı veri hikayeleri anlatan bir Instagram markası. Görünen her carousel kartı ve reel, elde tasarlanmak yerine spec dosyalarından okunup kendi render motorumuzla dergi kalitesinde üretiliyor.",
    challenge:
      "Sosyal medya temposunda sürekli içerik üretirken tasarım kalitesini sabit tutmak; tasarımı bir üretim bandına çevirip tek kaynaktan yeniden üretilebilir kılmak.",
    approach: [
      "İçeriği veri olarak modelledim: post ve reel'ler birer spec dosyası, gerisini motor hallediyor",
      "Playwright ile şablonu kare kare render edip ffmpeg ile 1080×1920 MP4'e çeviren pipeline kurdum",
      "Fraunces + IBM Plex Mono ve kağıt zeminli bir 'veri gazetesi' tasarım dili tanımladım",
      "Metin taşma QA'i, sahne önizlemeleri ve kaynak atıflarını pipeline'ın içine gömdüm",
    ],
    outcome: [
      "30 carousel ve 13 reel üretildi, tamamı koddan: 30'u animasyonlu 161 kart hiç tasarım aracı açılmadan çıktı",
      "Tek komutla tüm arşivi yeniden üretebilen içerik altyapısı",
      "Hook → reveal → data → surprise kurgusuyla kodlanmış reel formatı",
    ],
    metrics: [
      { label: "Carousel", value: "30" },
      { label: "Reel", value: "13" },
      { label: "Render kart", value: "161" },
    ],
    accent: "#ACE9FF",
    featured: true,
    media: true,
  },
  {
    slug: "bass-assistant",
    title: "Bass Assistant",
    titleLang: "en",
    client: "Kendi ürünüm",
    category: "Product · Chrome Extension",
    year: "2026",
    role: ["Product", "Full-Stack", "AI-Assisted"],
    stack: ["JavaScript (MV3)", "SVG UI", "AI Workflow"],
    status: "Kişisel proje",
    phase: "paused",
    summary:
      "Basçılar için ton motoru: Songsterr'den tek tıkla import, AI preset'leri ve sanal knob paneli.",
    intro:
      "Bass Assistant, basçılar için bir Chrome eklentisi: Songsterr'deki tab listesini tek tıkla içe aktarıyor, her şarkı için ChatGPT ile ton preset'i üretiyor ve tonu Sire Marcus Miller V3 MA'nın sanal knob panelinde görselleştiriyor. Çalışma zamanında hiçbir harici kütüphaneye bağlı değil.",
    challenge:
      "Dağınık AI araçlarını müzisyenin iş akışına gömülü, tek tıkla erişilebilir bir yardımcıya dönüştürmek; fiziksel bir enstrümanın kontrol hissini tarayıcıya taşımak.",
    approach: [
      "Songsterr'den setlist import'unu tek tıka indirdim; şarkılar otomatik dedup'lanarak içe alınıyor",
      "ChatGPT web otomasyonu + manuel fallback'li iki modlu AI ton üretimi kurdum",
      "Sire Marcus Miller V3 MA knob layoutunu SVG'de birebir modelledim: drag, scroll ve merkez detent etkileşimli",
      "AI önerisiyle kullanıcı ayarını ayrı katmanlarda tutan aiTone/userTone veri modelini tasarladım",
    ],
    outcome: [
      "Müzisyenin tarayıcısında yaşayan pratik bir asistan",
      "TR/EN tam i18n, popup + side panel çift arayüz",
      "Benzer-ton keşfi ve puanlamayla büyüyen kişisel ton kütüphanesi",
    ],
    metrics: [
      { label: "Sürüm", value: "v5.7" },
      { label: "i18n anahtarı (dil başına)", value: "232" },
      { label: "Dış kütüphane", value: "0" },
    ],
    accent: "#FFA387",
    media: true,
  },
  {
    slug: "duygu-sinan-arsivi",
    listed: false,
    title: "Duygu Sinan Arşivi",
    client: "Duygu Sinan",
    category: "Archive · Data Pipeline",
    year: "2026",
    role: ["Data Pipeline", "Otomasyon", "Bilgi Mimarisi"],
    stack: ["Python", "Pillow + pHash", "pypdf", "Statik HTML katalog"],
    status: "Teslim edildi",
    phase: "done",
    summary:
      "13 yıllık linol baskı üretimini tek bir dijital arşive dönüştüren envanter sistemi.",
    intro:
      "Duygu Sinan'ın 2013-2026 arası linol baskı üretimi; yüzlerce sertifika PDF'i ve fotoğraf halinde dağınık duruyordu. Bunu otomatik bir Python pipeline'ıyla 56 eser / 604 baskılık, filtrelenebilir tek bir arşive dönüştürdüm.",
    challenge:
      "Bozuk tablolar ve tutarsız kaynaklar arasında güvenilir tek bir envanter kurmak; yüzlerce görseli sertifikalarla insan hatası olmadan eşleştirmek.",
    approach: [
      "701 sertifika PDF'inden metin çıkarıp duplicate'leri otomatik ayıklayarak envanteri kurdum",
      "Görsel-sertifika eşleştirmesini pHash + SHA-256 + EXIF ile otomatize ettim",
      "Ardışık serial analiziyle 604 baskıyı 56 esere, 56 eseri 8 seriye grupladım",
      "Arama ve filtre destekli tek dosyalık interaktif HTML katalog teslim ettim",
    ],
    outcome: [
      "Her baskının kendi sertifikasına linklenen eksiksiz envanter",
      "Yeni eser eklenince zincirleme script'lerle yeniden inşa edilebilen arşiv",
      "Satış ve galeri takibi için tek güvenilir kaynak",
    ],
    metrics: [
      { label: "Eser", value: "56" },
      { label: "Baskı", value: "604" },
      { label: "Seri", value: "8" },
    ],
    accent: "#D9472C",
    media: true,
    mediaWide: true,
  },
  {
    slug: "vetvital",
    listed: false,
    title: "VetVital",
    titleLang: "en",
    client: "VetVital Veteriner Kliniği",
    category: "Concept · Product Site",
    year: "2026",
    role: ["Design", "Full-Stack", "Motion"],
    stack: ["Next.js 14", "Glassmorphism", "Adaptive Dark"],
    status: "Konsept · müşteri içerik topluyor",
    phase: "paused",
    summary:
      "Premium bir veteriner kliniği için Apple HIG ilhamlı, güven veren bir portal konsepti.",
    intro:
      "VetVital, Çankaya'da premium bir veteriner kliniği. Bu, sahiplerine güven ve sıcaklık hissi veren, aynı zamanda teknolojik ve modern duran bir dijital yüz için hazırladığım konsept tasarım. Klinik sitenin içeriğini toparlıyor; iş o yüzden beklemede, henüz yayına alınmış bir teslimat değil.",
    challenge:
      "Tıbbi ciddiyet ile evcil hayvan sıcaklığını aynı arayüzde dengelemek; her cihazda kusursuz çalışan adaptif bir karanlık mod kurmak.",
    approach: [
      "Apple HIG prensipleriyle yumuşak, okunaklı bir hiyerarşi tasarladım",
      "Glassmorphism katmanlarıyla derinlik ve premium his ekledim",
      "Sistem temasına uyan adaptif dark mode kurdum",
      "Hizmet sayfalarını sade bir kullanıcı yolculuğuna dizdim, randevuyu her hizmet sayfasında tek arama çağrısına bağladım",
    ],
    outcome: [
      "Markanın premium konumlandırmasını yansıtan modern bir portal yönü",
      "Cihazlar arası tutarlı, erişilebilir deneyim önerisi",
      "Randevu için hizmet sayfalarında net bir arama çağrısı",
    ],
    metrics: [],
    accent: "#8CC8DF",
    media: true,
    mediaWide: true,
  },
  {
    slug: "medikal-katalog",
    listed: false,
    title: "Medikal Katalog",
    client: "Anonim keşif çalışması",
    category: "Rebuild · Catalog Platform",
    year: "2026",
    role: ["Keşif & Veri", "Full-Stack", "SEO/i18n"],
    stack: ["Next.js 16", "next-intl", "Tailwind 4", "ContentSource → Payload"],
    status: "Arşiv · keşif çalışması",
    phase: "archived",
    summary:
      "Bir medikal katalog için tamamlanan keşif, veri modelleme ve iki dilli platform prototipi. Yayına alınmış bir müşteri işi değildir.",
    intro:
      "Bir medikal katalog için mevcut siteyi tarayıp yapılandırılmış envantere çevirdim; tek kod tabanında statik ve CMS'li paketleri destekleyen iki dilli bir Next.js prototipi hazırladım. Çalışma keşif ve teklif aşamasında kapandı; müşteri teslimatı veya canlı lansman yapılmadı. Müşteri bilgileri anonim tutuluyor.",
    challenge:
      "Yıllar içinde organik büyümüş bir katalog sitesini SEO kaybetmeden modern bir mimariye taşımak; müşterinin paket kararından bağımsız ilerleyebilen bir teknik temel kurmak.",
    approach: [
      "Eski sitenin tüm ürün sayfalarını tarayıp yapılandırılmış bir envantere dönüştürdüm",
      "Frontend'i veri kaynağından soyutladım: ContentSource arayüzüyle statik JSON'dan Payload CMS'e rota kodu değişmeden geçilebiliyor",
      "TR prefix'siz / EN prefix'li lokalize URL şeması ve içerik modelinden üretilen hreflang kurdum",
      "11 rota şablonunu iki dilde ayağa kaldırıp sıfır-konsol-hatası şartlı Playwright smoke testleriyle kanıtladım",
    ],
    outcome: [
      "Keşiften 301 haritasına, envanterden seed içeriğe uçtan uca hazırlık",
      "Müşterinin paket kararından bağımsız ilerleyen tek kod tabanı",
      "JSON-LD, dinamik sitemap ve i18n ile baştan kurulmuş SEO mimarisi",
    ],
    metrics: [
      { label: "Dil", value: "TR·EN" },
    ],
    accent: "#54A8C6",
  },
  {
    slug: "ancyra",
    title: "Ancyra",
    seoTitle: "Ancyra: Google Sites ile Web Sitesi",
    seoDescription:
      "Ancyra'nın 2018'den beri yayında olan web sitesini Google Sites ile tasarlayıp teslim ettim. Bir prodüksiyon şirketi için sade, kurumsal bir site.",
    client: "Ancyra OÜ",
    category: "Stüdyo sitesi · Google Sites",
    year: "2018",
    role: ["Tasarım", "İçerik kurulumu"],
    stack: ["Google Sites", "Özel alan adı"],
    status: "Yayında",
    phase: "done",
    url: "https://www.ancyra.eu",
    summary:
      "Ancyra'nın 2018'den beri yayında olan sitesini Google Sites ile tasarlayıp teslim ettim.",
    intro:
      "Ancyra OÜ, 2018'de Estonya'da kurulmuş bir film yapım şirketi. Fikirden senaryoya, çekimden kurguya ve animasyona kadar yapımı kendi bünyesinde yürütüyor. ancyra.eu sitesini 2018'de Google Sites ile tasarladım ve içeriğini birlikte kurduk. Site teslim ettiğim haliyle hâlâ kullanılıyor.",
    challenge:
      "Kod yazmadan, Google Sites'ın sınırları içinde bir prodüksiyon şirketine yakışan sade bir vitrin kurmak. Site İngilizce, uluslararası bir kitleye hitap ediyor. Şirketi, yapımcıyı ve ilk büyük yapımı birkaç sayfada anlatmak gerekiyordu.",
    approach: [
      "Siteyi beş sayfaya böldüm: ana sayfa, şirket ve yapımcı profili, yapımlar, referanslar ve iletişim",
      "Bulut görseli üzerinde logoyu öne çıkaran tam ekran bir açılış kurdum",
      "Şirket sayfasında hizmetleri ve yapımcının profilini birlikte anlattım",
      "Yapımlar sayfasında uluslararası festivallerde gösterilen Hermana belgeselini öne çıkardım",
      "Referansları (BluTV, Avrupa Müzik) ayrı bir sayfada topladım",
    ],
    outcome: [
      "2018'den beri yayında, teslim edildiği haliyle kullanılıyor",
      "Bir film şirketinin İngilizce, beş sayfalık kurumsal vitrini",
      "Ancyra'yla iş birliği sitede kalmadı. 2018'den beri proje bazında kurgu ve post-prodüksiyon tarafında da çalışıyorum",
      "2021: European Union in Türkiye için Suriyeli çocukların eğitimi temalı kurumsal videoda kurgu ve Türkçe, İngilizce, Arapça altyazı",
      "2022: BluTV'de yayımlanan Oyun belgesel dizisinde kamera ve post-prodüksiyon desteği",
      "2024: Ankara Montessori Akademi için tanıtım filmi ve dikey video kurgusu",
    ],
    metrics: [
      { label: "Sayfa", value: "5" },
      { label: "Dil", value: "EN" },
      { label: "Yayına çıktığı yıl", value: "2018" },
    ],
    // Captured from the live www.ancyra.eu (Google Sites build, 2018).
    media: true,
    mediaWide: true,
    accent: "#FD755B",
  },
];

/** Category lines are English unless they carry a Turkish letter. */
export const categoryLang = (category: string) => (/[çğıöşüÇĞİÖŞÜ]/.test(category) ? undefined : "en");

/** Cases shown in the showcase, the sitemap and prev/next navigation. */
export const listedWork = work.filter((w) => w.listed !== false);

export const featuredWork = listedWork.filter((w) => w.featured);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return work.find((w) => w.slug === slug);
}

/**
 * Walks the listed cases only. An unlisted case still renders, but it must not
 * hand visitors a prev/next link into a page the showcase never offered.
 */
export function adjacentWork(slug: string) {
  const i = listedWork.findIndex((w) => w.slug === slug);
  if (i === -1) return { next: listedWork[0] };
  return { next: listedWork[(i + 1) % listedWork.length] };
}
