import { imageBank } from "./site";

export type ProjectStatus = "planlanan" | "devam-eden" | "tamamlanan" | "gizli";

export type Project = {
  title: string;
  slug: string;
  district: string;
  neighborhood: string;
  type: "Konut" | "Ticari" | "Karma";
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  description: string;
  image: string;
  constructionArea?: string;
  unitCount?: string;
  commercialInfo?: string;
  deliveryStatus: string;
  features: string[];
  socialAreas: string[];
  isConcept?: boolean;
};

export type Service = {
  title: string;
  slug: string;
  summary: string;
  suitableFor: string[];
  benefits: string[];
  process: string[];
  faqs: FAQ[];
};

export type FAQ = {
  question: string;
  answer: string;
};

export type DistrictLanding = {
  name: string;
  slug: string;
  title: string;
  description: string;
  localFocus: string;
  services: string[];
  suitableFor: string[];
  faqs: FAQ[];
};

export type BlogPost = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  body: string[];
  faqs: FAQ[];
};

export const trustItems = [
  "İstanbul odaklı proje geliştirme",
  "Kentsel dönüşüm uzmanlığı",
  "Konut ve ticari yapı üretimi",
  "Şeffaf teklif süreci",
  "Anahtar teslim inşaat yaklaşımı",
];

export const processSteps = [
  "Ön görüşme",
  "Yerinde inceleme",
  "Fizibilite",
  "Teklif modeli",
  "Sözleşme",
  "Projelendirme",
  "Ruhsat süreci",
  "Yıkım ve inşaat",
  "Teslim",
  "Satış sonrası destek",
];

export const services: Service[] = [
  {
    title: "Kentsel Dönüşüm",
    slug: "kentsel-donusum",
    summary:
      "Riskli yapı, apartman ve parsel ölçeğindeki dönüşüm talepleri için şeffaf ön değerlendirme ve teklif modeli oluştururuz.",
    suitableFor: [
      "Apartman malik ve hak sahipleri",
      "Riskli yapı tespiti sürecini araştıran bina temsilcileri",
      "Parselini modern bir konut projesiyle değerlendirmek isteyen arsa sahipleri",
    ],
    benefits: [
      "Maliklerle düzenli ve açık iletişim",
      "Teknik, idari ve ticari başlıkların birlikte ele alınması",
      "Resmi süreçlere uygun planlama yaklaşımı",
    ],
    process: [
      "Talep ve lokasyon bilgileri alınır.",
      "Bina, arsa ve malik yapısı ön değerlendirilir.",
      "Uygun teklif modeli alternatifleri hazırlanır.",
      "Mutabakat sonrası proje ve ruhsat koordinasyonu başlar.",
    ],
    faqs: [
      {
        question: "Kentsel dönüşüm için ilk bilgi görüşmesi ücretli mi?",
        answer:
          "İlk görüşme ve temel talep değerlendirmesi ücretsiz olarak planlanabilir. Detaylı teknik çalışmalar kapsamına göre ayrıca değerlendirilir.",
      },
      {
        question: "Kesin dönüşüm veya ruhsat garantisi veriliyor mu?",
        answer:
          "Hayır. Resmi süreçler, imar koşulları ve yetkili kurum değerlendirmeleri dikkate alınır; kesin hukuki veya idari garanti verilmez.",
      },
    ],
  },
  {
    title: "Kat Karşılığı İnşaat",
    slug: "kat-karsiligi-insaat",
    summary:
      "Arsa sahipleri için lokasyon, imar, maliyet ve satış potansiyelini birlikte ele alan kat karşılığı teklif süreci yürütürüz.",
    suitableFor: [
      "Arsasını değerlendirmek isteyen mülk sahipleri",
      "Kat karşılığı veya hasılat paylaşımı modeli araştıran yatırımcılar",
      "Ada/parsel bilgisiyle ön fizibilite almak isteyen kişiler",
    ],
    benefits: [
      "Arsa potansiyeline göre gerçekçi teklif yaklaşımı",
      "Mimari, ticari ve satış perspektifinin birlikte değerlendirilmesi",
      "Sözleşme öncesi net kapsam ve beklenti yönetimi",
    ],
    process: [
      "Ada/parsel ve imar bilgileri alınır.",
      "Yaklaşık proje potansiyeli incelenir.",
      "İş modeli ve paylaşım alternatifleri değerlendirilir.",
      "Uygun bulunursa detaylı teklif hazırlanır.",
    ],
    faqs: [
      {
        question: "Ada/parsel bilgisi olmadan başvuru yapılabilir mi?",
        answer:
          "Yapılabilir; ancak sağlıklı ön değerlendirme için ada/parsel veya güncel imar bilgisi paylaşılması önerilir.",
      },
    ],
  },
  {
    title: "Lüks Konut İnşaatı",
    slug: "luks-konut-insaati",
    summary:
      "Konfor, malzeme kalitesi, yaşanabilir plan ve lokasyon değerini birlikte ele alan premium konut projeleri geliştiririz.",
    suitableFor: [
      "Nitelikli konut projesi geliştirmek isteyen arsa sahipleri",
      "Premium segmentte yatırım fırsatı arayan yatırımcılar",
      "Satış değeri yüksek konut konsepti isteyen paydaşlar",
    ],
    benefits: [
      "Yaşanabilir plan kurgusu",
      "Malzeme ve cephe kalitesinde seçici yaklaşım",
      "Lokasyon değerini destekleyen mimari dil",
    ],
    process: [
      "Hedef kitle ve lokasyon analizi yapılır.",
      "Konsept ve mimari ön kararlar hazırlanır.",
      "Teknik koordinasyon ve uygulama planı oluşturulur.",
    ],
    faqs: [
      {
        question: "Lüks konut yaklaşımı sadece pahalı malzeme anlamına mı gelir?",
        answer:
          "Hayır. Plan kalitesi, gün ışığı, mahremiyet, ortak alanlar, cephe dili ve sürdürülebilir işletme maliyeti birlikte değerlendirilir.",
      },
    ],
  },
  {
    title: "Ticari Yapılar",
    slug: "ticari-yapilar",
    summary:
      "Mağaza, ofis, karma kullanım ve ticari bağımsız bölümlerde işlevselliği ve yatırım değerini merkeze alan projeler üretiriz.",
    suitableFor: [
      "Ticari parsel veya karma proje geliştirmek isteyen yatırımcılar",
      "Zemin ticari alanı güçlü projeler isteyen arsa sahipleri",
    ],
    benefits: [
      "Kullanıcı trafiği ve cephe görünürlüğü dikkate alınır",
      "Esnek kullanım senaryoları planlanır",
      "İşletme ve satış potansiyeli birlikte ele alınır",
    ],
    process: [
      "Lokasyon ve kullanım senaryosu incelenir.",
      "Ticari alan kurgusu ve erişim kararları değerlendirilir.",
      "Uygulama ve teslim kapsamı netleştirilir.",
    ],
    faqs: [
      {
        question: "Ticari alanlar için kiralama potansiyeli değerlendiriliyor mu?",
        answer:
          "Ön değerlendirmede lokasyon, görünürlük ve kullanım esnekliği gibi başlıklar incelenir; kesin gelir garantisi verilmez.",
      },
    ],
  },
  {
    title: "Anahtar Teslim İnşaat",
    slug: "anahtar-teslim-insaat",
    summary:
      "Projelendirmeden uygulamaya, koordinasyondan teslim sürecine kadar kapsamı net tanımlanmış inşaat yönetimi sunarız.",
    suitableFor: [
      "Tek muhatapla ilerlemek isteyen mülk sahipleri",
      "Kapsam, süre ve teslim standardını baştan netleştirmek isteyen yatırımcılar",
    ],
    benefits: [
      "Kapsam ve sorumlulukların netleştirilmesi",
      "Saha ve tedarik koordinasyonu",
      "Teslim standardı odaklı uygulama takibi",
    ],
    process: [
      "İhtiyaç ve kapsam belirlenir.",
      "Teknik şartname ve uygulama programı hazırlanır.",
      "Saha uygulaması düzenli raporlama ile yürütülür.",
    ],
    faqs: [
      {
        question: "Anahtar teslim kapsamı her projede aynı mı?",
        answer:
          "Hayır. Kapsam, proje tipi ve beklentilere göre sözleşme öncesinde yazılı olarak netleştirilmelidir.",
      },
    ],
  },
  {
    title: "Proje Geliştirme",
    slug: "proje-gelistirme",
    summary:
      "Arsa, lokasyon ve pazar beklentilerini birlikte analiz ederek uygulanabilir proje konsepti ve fizibilite yaklaşımı oluştururuz.",
    suitableFor: [
      "Arsasının en uygun kullanımını araştıran mülk sahipleri",
      "Yatırım potansiyeli görmek isteyen yatırımcılar",
    ],
    benefits: [
      "Lokasyon ve hedef kitle uyumu",
      "Satılabilir/kullanılabilir alan dengesi",
      "Erken aşamada risklerin görünür hale gelmesi",
    ],
    process: [
      "Arsa ve çevre verileri toplanır.",
      "Pazar ve kullanım senaryoları incelenir.",
      "Ön fizibilite ve konsept önerisi hazırlanır.",
    ],
    faqs: [
      {
        question: "Fizibilite raporu resmi belge yerine geçer mi?",
        answer:
          "Hayır. Ön fizibilite karar destek çalışmasıdır; resmi ve hukuki süreçlerde yetkili uzman ve kurum görüşleri esas alınmalıdır.",
      },
    ],
  },
  {
    title: "Mimari ve Uygulama Koordinasyonu",
    slug: "mimari-uygulama-koordinasyonu",
    summary:
      "Mimari, mühendislik ve saha uygulama ekipleri arasında tutarlı koordinasyon sağlayarak proje kararlarının sahaya doğru aktarılmasını hedefleriz.",
    suitableFor: [
      "Çok disiplinli proje koordinasyonu isteyen yatırımcılar",
      "Uygulama kalitesini ve karar takibini önemseyen proje sahipleri",
    ],
    benefits: [
      "Disiplinler arası iletişim",
      "Revizyon ve karar takibi",
      "Uygulama kalitesinde süreklilik",
    ],
    process: [
      "Proje ekipleri ve sorumluluklar belirlenir.",
      "Koordinasyon toplantıları planlanır.",
      "Saha kararları düzenli olarak takip edilir.",
    ],
    faqs: [
      {
        question: "Mimari kararlar uygulama sırasında değişebilir mi?",
        answer:
          "Saha koşulları veya resmi süreçler gereği revizyon ihtiyacı doğabilir. Bu durumda kararlar teknik ekiplerle birlikte değerlendirilir.",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Kadıköy Yaşam Projesi",
    slug: "kadikoy-yasam-projesi",
    district: "Kadıköy",
    neighborhood: "Merkez aks",
    type: "Konut",
    status: "planlanan",
    statusLabel: "Planlanan",
    summary:
      "Kadıköy’de konforlu plan çözümleri ve modern cephe yaklaşımıyla geliştirilen planlama aşaması.",
    description:
      "Proje bilgileri planlama süreci tamamlandığında yayınlanacaktır. Mevcut aşamada lokasyon, planlama yaklaşımı ve ön talep süreci paylaşılmaktadır.",
    image: imageBank.residential,
    constructionArea: "Planlama sürecinde",
    unitCount: "Planlama sürecinde",
    commercialInfo: "Değerlendiriliyor",
    deliveryStatus: "Detaylar yakında paylaşılacaktır",
    features: ["Modern cephe kurgusu", "Yaşanabilir plan yaklaşımı", "Otopark ve ortak alan değerlendirmesi"],
    socialAreas: ["Peyzaj alanı", "Giriş lobisi", "Bisiklet parkı"],
    isConcept: true,
  },
  {
    title: "Ümraniye Ticari Karma Alan",
    slug: "umraniye-ticari-karma-alan",
    district: "Ümraniye",
    neighborhood: "Finans aksı çevresi",
    type: "Karma",
    status: "planlanan",
    statusLabel: "Planlanan",
    summary:
      "Ticari görünürlük ve konut konforunu bir arada ele alan karma kullanım ön değerlendirmesi.",
    description:
      "Proje resmi planlama süreci tamamlandığında detaylı inşaat alanı, bağımsız bölüm ve teslim bilgileri yayınlanacaktır.",
    image: imageBank.office,
    constructionArea: "Ön fizibilite aşamasında",
    unitCount: "Ön fizibilite aşamasında",
    commercialInfo: "Zemin ticari alan kurgusu değerlendiriliyor",
    deliveryStatus: "Planlama aşaması",
    features: ["Ticari cephe analizi", "Esnek kullanım senaryosu", "Ulaşım aksı değerlendirmesi"],
    socialAreas: ["Karşılama alanı", "Ticari giriş", "Açık dolaşım alanı"],
    isConcept: true,
  },
  {
    title: "Maltepe Konfor Konutları",
    slug: "maltepe-konfor-konutlari",
    district: "Maltepe",
    neighborhood: "E-5 ve sahil bağlantı aksı",
    type: "Konut",
    status: "devam-eden",
    statusLabel: "Ön Değerlendirme",
    summary:
      "Maltepe’de dönüşüm potansiyeli olan parseller için konfor ve değer odaklı proje yaklaşımı.",
    description:
      "Bu proje başlığı, bölgede değerlendirilen talepler için temsilî vitrin niteliğindedir. Net proje bilgileri süreç olgunlaştığında paylaşılacaktır.",
    image: imageBank.detail,
    constructionArea: "Değerlendirme aşamasında",
    unitCount: "Değerlendirme aşamasında",
    commercialInfo: "Bulunmuyor veya sınırlı",
    deliveryStatus: "Ön değerlendirme",
    features: ["Gün ışığı odaklı planlama", "Aile yaşamına uygun metrekareler", "Dayanıklı malzeme yaklaşımı"],
    socialAreas: ["Peyzaj avlusu", "Çocuk alanı", "Kapalı otopark"],
    isConcept: true,
  },
];

export const districts: DistrictLanding[] = [
  {
    name: "Kadıköy",
    slug: "kadikoy",
    title: "Kadıköy’de Kentsel Dönüşüm İçin Güvenilir Müteahhitlik Çözümleri",
    description:
      "Kadıköy’de riskli yapıların yenilenmesi, arsa değerlendirme ve modern yaşam alanları geliştirme süreçlerinde şeffaf ve planlı çözümler sunuyoruz.",
    localFocus:
      "Kadıköy’de parsel değeri, mahalle dokusu, ulaşım bağlantıları ve malik beklentileri dönüşüm kararlarında birlikte ele alınmalıdır.",
    services: ["Kentsel dönüşüm", "Kat karşılığı inşaat", "Lüks konut geliştirme"],
    suitableFor: ["Apartman malikleri", "Arsa sahipleri", "Ön talep oluşturmak isteyen alıcılar"],
    faqs: [
      {
        question: "Kadıköy’de henüz projeniz yoksa başvuru yapabilir miyim?",
        answer:
          "Evet. Bu bölgede kentsel dönüşüm, arsa değerlendirme ve proje geliştirme taleplerini ön değerlendirme kapsamında inceliyoruz.",
      },
      {
        question: "Kadıköy için teklif süreci nasıl başlar?",
        answer:
          "İlçe, mahalle, bina durumu ve malik yapısı bilgileri alınır; ardından ön değerlendirme görüşmesi planlanır.",
      },
    ],
  },
  {
    name: "Üsküdar",
    slug: "uskudar",
    title: "Üsküdar’da Kentsel Dönüşüm ve Arsa Değerlendirme",
    description:
      "Üsküdar’da boğaz hattı, mahalle dokusu ve parsel koşullarını dikkate alan dönüşüm ve proje geliştirme yaklaşımı sunuyoruz.",
    localFocus:
      "Üsküdar’da tarihi doku, eğimli araziler ve ulaşım bağlantıları proje kararlarında dikkatle analiz edilmelidir.",
    services: ["Kentsel dönüşüm", "Kat karşılığı inşaat", "Mimari koordinasyon"],
    suitableFor: ["Bina temsilcileri", "Hisseli arsa sahipleri", "Yatırımcılar"],
    faqs: [
      {
        question: "Üsküdar’da arsa karşılığı inşaat değerlendiriyor musunuz?",
        answer:
          "Uygun imar ve lokasyon bilgileri paylaşıldığında arsa karşılığı veya farklı iş modelleri ön değerlendirmeye alınabilir.",
      },
    ],
  },
  {
    name: "Ataşehir",
    slug: "atasehir",
    title: "Ataşehir Kentsel Dönüşüm ve Müteahhitlik Hizmetleri",
    description:
      "Ataşehir’de konut, karma kullanım ve ticari potansiyeli birlikte ele alan değer odaklı müteahhitlik çözümleri geliştiriyoruz.",
    localFocus:
      "Ataşehir’de planlı konut bölgeleri, ticari akslar ve yeni yaşam standartları dönüşüm projelerinde belirleyici olur.",
    services: ["Kentsel dönüşüm", "Karma proje geliştirme", "Ticari yapı"],
    suitableFor: ["Arsa sahipleri", "Apartman malikleri", "Ticari yatırımcılar"],
    faqs: [
      {
        question: "Ataşehir’de ticari alan içeren projeler değerlendiriliyor mu?",
        answer:
          "Evet. Zemin ticari potansiyeli olan parsellerde kullanım senaryosu ve yatırım değeri birlikte incelenir.",
      },
    ],
  },
  {
    name: "Maltepe",
    slug: "maltepe",
    title: "Maltepe’de Kentsel Dönüşüm İçin Ön Değerlendirme",
    description:
      "Maltepe’de dönüşüm potansiyeli bulunan bina ve arsalar için konforlu konut ve kat karşılığı inşaat çözümleri planlıyoruz.",
    localFocus:
      "Maltepe’de sahil, E-5 ve metro bağlantıları proje değerini etkileyen önemli başlıklardır.",
    services: ["Kentsel dönüşüm", "Kat karşılığı inşaat", "Anahtar teslim inşaat"],
    suitableFor: ["Malik kurulları", "Arsa sahipleri", "Konut yatırımcıları"],
    faqs: [
      {
        question: "Maltepe’de bina yaşı ön değerlendirmede önemli mi?",
        answer:
          "Evet. Bina yaşı, kat adedi, bağımsız bölüm sayısı ve parsel bilgileri ön değerlendirmede birlikte ele alınır.",
      },
    ],
  },
  {
    name: "Kartal",
    slug: "kartal",
    title: "Kartal Kentsel Dönüşüm ve Proje Geliştirme",
    description:
      "Kartal’da dönüşen ulaşım aksları ve gelişen konut bölgeleri için şeffaf teklif ve proje geliştirme yaklaşımı sunuyoruz.",
    localFocus:
      "Kartal’da ulaşım, manzara potansiyeli ve parsel ölçeği proje konseptini doğrudan etkiler.",
    services: ["Kentsel dönüşüm", "Proje geliştirme", "Lüks konut"],
    suitableFor: ["Arsa sahipleri", "Ada bazlı dönüşüm arayan malikler", "Yatırımcılar"],
    faqs: [
      {
        question: "Kartal’da ada bazlı dönüşüm talepleri değerlendiriliyor mu?",
        answer:
          "Evet. Malik yapısı, parsel bütünlüğü ve imar koşulları uygun olduğunda ada bazlı talepler ön değerlendirmeye alınır.",
      },
    ],
  },
  {
    name: "Beşiktaş",
    slug: "besiktas",
    title: "Beşiktaş’ta Kentsel Dönüşüm ve Premium Konut Yaklaşımı",
    description:
      "Beşiktaş’ta değerli parseller ve sınırlı arsa koşulları için nitelikli konut ve dönüşüm çözümleri geliştiriyoruz.",
    localFocus:
      "Beşiktaş’ta lokasyon değeri yüksek olsa da parsel koşulları ve mevcut yapılaşma dikkatli analiz edilmelidir.",
    services: ["Kentsel dönüşüm", "Lüks konut", "Mimari koordinasyon"],
    suitableFor: ["Apartman malikleri", "Mülk sahipleri", "Premium konut yatırımcıları"],
    faqs: [
      {
        question: "Beşiktaş’ta küçük parseller değerlendirilebilir mi?",
        answer:
          "Parselin imar durumu, mevcut yapı ve komşu parsellerle ilişki ihtimalleri ön değerlendirmede incelenir.",
      },
    ],
  },
  {
    name: "Şişli",
    slug: "sisli",
    title: "Şişli Kentsel Dönüşüm ve Ticari Yapı Çözümleri",
    description:
      "Şişli’de merkezi konum, ticari potansiyel ve konut ihtiyacını birlikte ele alan dönüşüm yaklaşımı sunuyoruz.",
    localFocus:
      "Şişli’de karma kullanım, otopark, yaya erişimi ve ticari cepheler proje değerini belirleyen başlıklardır.",
    services: ["Kentsel dönüşüm", "Ticari yapılar", "Karma proje"],
    suitableFor: ["Merkezi lokasyon mülk sahipleri", "İş yeri yatırımcıları", "Apartman malikleri"],
    faqs: [
      {
        question: "Şişli’de ticari bağımsız bölüm planlaması yapılabilir mi?",
        answer:
          "İmar koşulları ve lokasyon potansiyeli uygunsa ticari bağımsız bölüm senaryoları ön değerlendirmeye dahil edilir.",
      },
    ],
  },
  {
    name: "Bakırköy",
    slug: "bakirkoy",
    title: "Bakırköy’de Kentsel Dönüşüm ve Kat Karşılığı İnşaat",
    description:
      "Bakırköy’de olgun konut dokusu ve yüksek yaşam beklentileri için güven veren dönüşüm çözümleri planlıyoruz.",
    localFocus:
      "Bakırköy’de mahalle ölçeği, sahil bağlantısı ve mevcut apartman yapısı teklif modelini etkiler.",
    services: ["Kentsel dönüşüm", "Kat karşılığı inşaat", "Anahtar teslim"],
    suitableFor: ["Apartman yönetimleri", "Arsa sahipleri", "Konut alıcıları"],
    faqs: [
      {
        question: "Bakırköy’de malik iletişimi nasıl yönetilir?",
        answer:
          "Maliklerle düzenli bilgilendirme ve yazılı kapsam paylaşımı esas alınır; nihai süreç resmi gerekliliklere göre ilerler.",
      },
    ],
  },
  {
    name: "Sarıyer",
    slug: "sariyer",
    title: "Sarıyer’de Lüks Konut ve Arsa Değerlendirme",
    description:
      "Sarıyer’de doğal çevre, düşük yoğunluk ve premium yaşam beklentilerini dikkate alan proje geliştirme çözümleri sunuyoruz.",
    localFocus:
      "Sarıyer’de topografya, manzara, erişim ve çevresel hassasiyetler proje kararlarının merkezindedir.",
    services: ["Lüks konut", "Proje geliştirme", "Anahtar teslim inşaat"],
    suitableFor: ["Arsa sahipleri", "Villa/konut yatırımcıları", "Premium segment kullanıcılar"],
    faqs: [
      {
        question: "Sarıyer’de villa tipi projeler değerlendiriliyor mu?",
        answer:
          "Evet. Arsa koşulları ve imar uygunluğu incelenerek nitelikli konut senaryoları ön değerlendirilir.",
      },
    ],
  },
  {
    name: "Ümraniye",
    slug: "umraniye",
    title: "Ümraniye’de Kentsel Dönüşüm ve Karma Proje Geliştirme",
    description:
      "Ümraniye’de gelişen ticari merkezler ve konut bölgeleri için dönüşüm ve karma kullanım projeleri değerlendiriyoruz.",
    localFocus:
      "Ümraniye’de finans ve ulaşım aksları çevresindeki parsellerde ticari değer ile konut ihtiyacı birlikte düşünülmelidir.",
    services: ["Kentsel dönüşüm", "Ticari yapılar", "Karma proje"],
    suitableFor: ["Arsa sahipleri", "İş yeri yatırımcıları", "Apartman malikleri"],
    faqs: [
      {
        question: "Ümraniye’de karma proje teklifi alınabilir mi?",
        answer:
          "Uygun parsellerde konut ve ticari alan senaryoları ön fizibilite kapsamında değerlendirilebilir.",
      },
    ],
  },
  {
    name: "Pendik",
    slug: "pendik",
    title: "Pendik Kentsel Dönüşüm ve Arsa Karşılığı İnşaat",
    description:
      "Pendik’te ulaşım bağlantıları ve gelişim alanlarını dikkate alan konut, ticari yapı ve arsa değerlendirme çözümleri sunuyoruz.",
    localFocus:
      "Pendik’te ulaşım projeleri, geniş parseller ve gelişen konut talebi dönüşüm kararlarında öne çıkar.",
    services: ["Kentsel dönüşüm", "Arsa karşılığı inşaat", "Proje geliştirme"],
    suitableFor: ["Geniş parsel sahipleri", "Malik grupları", "Yatırımcılar"],
    faqs: [
      {
        question: "Pendik’te arsa karşılığı teklif modeli nasıl belirlenir?",
        answer:
          "İmar durumu, arsa alanı, lokasyon ve piyasa koşulları birlikte değerlendirilerek uygun model araştırılır.",
      },
    ],
  },
  {
    name: "Beylikdüzü",
    slug: "beylikduzu",
    title: "Beylikdüzü’nde Kentsel Dönüşüm ve Site Ölçeğinde Proje Planlama",
    description:
      "Beylikdüzü’nde site ölçeği, ulaşım bağlantısı ve aile yaşamı odağında konut projeleri için ön değerlendirme sunuyoruz.",
    localFocus:
      "Beylikdüzü’nde geniş parsel yapısı, otopark, peyzaj ve sosyal alan beklentileri planlamada belirleyicidir.",
    services: ["Kentsel dönüşüm", "Konut projeleri", "Anahtar teslim inşaat"],
    suitableFor: ["Site yönetimleri", "Arsa sahipleri", "Aile odaklı konut alıcıları"],
    faqs: [
      {
        question: "Beylikdüzü’nde site ölçeğinde dönüşüm değerlendiriliyor mu?",
        answer:
          "Evet. Site ölçeğinde taleplerde malik yapısı, parsel bütünlüğü ve uygulama etapları ön değerlendirmeye alınır.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "İstanbul’da Kentsel Dönüşüm Süreci Nasıl İşler?",
    slug: "istanbulda-kentsel-donusum-sureci-nasil-isler",
    category: "Kentsel dönüşüm rehberi",
    excerpt:
      "Maliklerin ilk görüşmeden sözleşme ve proje koordinasyonuna kadar bilmesi gereken temel başlıklar.",
    publishedAt: "2026-05-01",
    readingTime: "6 dk",
    body: [
      "Kentsel dönüşüm süreci her bina ve parselde aynı şekilde ilerlemez. Bina durumu, malik yapısı, imar koşulları ve resmi süreçler birlikte değerlendirilmelidir.",
      "Sağlıklı başlangıç için ilçe, mahalle, bağımsız bölüm sayısı, bina yaşı, arsa alanı ve mevcut belgeler toplanır. Bu bilgiler ön değerlendirme niteliğindedir.",
      "Bu içerik genel bilgilendirme amaçlıdır. Resmi ve hukuki süreçlerde ilgili kurumlar, uzmanlar ve yetkili danışmanlardan destek alınmalıdır.",
    ],
    faqs: [
      {
        question: "Her bina için aynı teklif modeli geçerli midir?",
        answer:
          "Hayır. Teklif modeli arsa, imar, malik yapısı, maliyet ve piyasa koşullarına göre değişir.",
      },
    ],
  },
  {
    title: "Kat Karşılığı İnşaat Sözleşmesinde Nelere Dikkat Edilmeli?",
    slug: "kat-karsiligi-insaat-sozlesmesinde-nelere-dikkat-edilmeli",
    category: "Kat karşılığı inşaat rehberi",
    excerpt:
      "Arsa sahiplerinin kapsam, teslim standardı, süre ve yükümlülükler açısından dikkat etmesi gereken başlıklar.",
    publishedAt: "2026-04-18",
    readingTime: "7 dk",
    body: [
      "Kat karşılığı inşaat görüşmelerinde yalnızca paylaşım oranı değil, teslim standardı, teknik şartname, süreç yönetimi ve taraf sorumlulukları da değerlendirilmelidir.",
      "Sözleşme öncesinde proje kapsamının yazılı hale getirilmesi, beklentilerin daha sağlıklı yönetilmesine yardımcı olur.",
      "Bu yazı hukuki danışmanlık niteliğinde değildir. Sözleşme süreçlerinde uzman hukuk danışmanlarından destek alınmalıdır.",
    ],
    faqs: [
      {
        question: "En yüksek oran her zaman en iyi teklif midir?",
        answer:
          "Hayır. Uygulanabilirlik, finansal güç, teslim standardı ve süreç güvenilirliği birlikte değerlendirilmelidir.",
      },
    ],
  },
  {
    title: "Müteahhit Seçerken Sorulması Gereken 10 Soru",
    slug: "muteahhit-secerken-sorulmasi-gereken-10-soru",
    category: "Müteahhit seçimi",
    excerpt:
      "Apartman maliklerinin güven, iletişim, süreç ve teklif kalitesini anlamak için kullanabileceği soru seti.",
    publishedAt: "2026-03-28",
    readingTime: "5 dk",
    body: [
      "Müteahhit seçimi sadece fiyat veya paylaşım oranı üzerinden yapılmamalıdır. Ekip yapısı, iletişim düzeni, teknik yaklaşım ve şeffaflık önemlidir.",
      "Soru seti; teklif kapsamı, zaman planı, malik bilgilendirme düzeni, teknik şartname ve referans yaklaşımı gibi başlıkları içermelidir.",
    ],
    faqs: [
      {
        question: "Referans proje yoksa firma tamamen elenmeli mi?",
        answer:
          "Yeni firmalar için ekip tecrübesi, çözüm ortakları, yaklaşım dokümanları ve şeffaf süreç kurgusu ayrıca incelenebilir.",
      },
    ],
  },
  {
    title: "Riskli Yapı Tespiti Sonrası Maliklerin Önündeki Genel Adımlar",
    slug: "riskli-yapi-tespiti-sonrasi-genel-adimlar",
    category: "Depreme dayanıklı yapı",
    excerpt:
      "Riskli yapı tespiti sonrasında maliklerin genel olarak araştırması gereken süreç başlıkları.",
    publishedAt: "2026-03-10",
    readingTime: "6 dk",
    body: [
      "Riskli yapı tespiti sonrasında süreç resmi mevzuat, kurum kararları ve maliklerin alacağı kararlarla şekillenir.",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı kaynaklarında riskli bina süreçleri hakkında genel bilgilendirmeler yer alır. Güncel ve resmi süreçler için yetkili kurumlar esas alınmalıdır.",
    ],
    faqs: [
      {
        question: "Bu yazı resmi süreç yerine geçer mi?",
        answer:
          "Hayır. İçerik yalnızca genel bilgilendirme amaçlıdır; resmi süreçlerde ilgili kurumlar ve uzmanlar esas alınmalıdır.",
      },
    ],
  },
  {
    title: "İstanbul’da İlçe Bazlı Kentsel Dönüşüm Aramaları Neden Önemli?",
    slug: "istanbulda-ilce-bazli-kentsel-donusum-aramalari-neden-onemli",
    category: "İstanbul ilçe rehberi",
    excerpt:
      "Kadıköy, Üsküdar, Ataşehir ve diğer ilçelerde dönüşüm taleplerinin neden yerel dinamiklerle değerlendirilmesi gerektiği.",
    publishedAt: "2026-02-25",
    readingTime: "4 dk",
    body: [
      "İstanbul’da her ilçenin yapı stoku, ulaşım ağı, arsa değeri ve kullanıcı beklentisi farklıdır. Bu nedenle ilçe bazlı landing page ve içerik sistemi SEO kadar kullanıcı güveni için de önemlidir.",
      "Yerel içerikler kopya metinlerden kaçınmalı, her ilçenin özgün dinamiklerini ve kullanıcı sorularını yanıtlamalıdır.",
    ],
    faqs: [
      {
        question: "İlçe sayfaları aynı metinle kurulabilir mi?",
        answer:
          "Kurulmamalıdır. Kopya içerik hem SEO performansını hem de kullanıcı güvenini zayıflatır.",
      },
    ],
  },
];

export const globalFaqs: FAQ[] = [
  {
    question: "Ön değerlendirme başvurusu hukuki danışmanlık sayılır mı?",
    answer:
      "Hayır. Ön değerlendirme, paylaşılan bilgiler üzerinden genel bir proje ve teklif görüşmesi başlatır. Resmi ve hukuki süreçlerde yetkili uzmanlardan destek alınmalıdır.",
  },
  {
    question: "Dosya yüklemek zorunlu mu?",
    answer:
      "Hayır. Dosya yükleme opsiyoneldir; ancak tapu, imar durumu veya yapı bilgileri ön değerlendirmeyi hızlandırabilir.",
  },
  {
    question: "Başvurudan sonra ne kadar sürede dönüş yapılır?",
    answer:
      "İş yoğunluğuna göre değişmekle birlikte, nitelikli başvurular için kısa sürede telefon veya e-posta ile dönüş hedeflenir.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getDistrict(slug: string) {
  return districts.find((district) => district.slug === slug);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
