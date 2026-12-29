import { DeliveryZone, LocalizedText, MenuItem } from "@/types/kitchen";

export const KITCHEN_WHATSAPP_RAW = "905515137827";
export const KITCHEN_WHATSAPP_DISPLAY = "+90 551 513 78 27";
export const KITCHEN_WHATSAPP_LINK = `https://wa.me/${KITCHEN_WHATSAPP_RAW}`;
export const KITCHEN_WHATSAPP_GROUP_LINK =
  "https://chat.whatsapp.com/H43N40K3YgZK9PUlew5tmQ";
export const KITCHEN_TEL_LINK = `tel:+${KITCHEN_WHATSAPP_RAW}`;

export const MENU_ITEMS: MenuItem[] = [
  // =========================================================================
  // 1. Sandwiches & Egyptian Breakfast (ساندويتشات وفطار) — Available All Week
  // =========================================================================
  {
    id: "potato-sandwich",
    category: "breakfast",
    name: {
      ar: "ساندوتش البطاطس",
      tr: "Mısır Ekmeğinde Kızarmış Patates Sandviç",
    },
    description: {
      ar: "بطاطس محمرة ذهبية مقرمشة في العيش المصري البلدي الطازج المخبوز بالحبة الكاملة.",
      tr: "Tam buğdaylı taze ev yapımı Mısır baladi ekmeği arasında altın renginde çıtır patates kızartması.",
    },
    portionLabel: {
      ar: "بالعيش المصري البلدي بالحبة الكاملة",
      tr: "Tam Buğday Mısır Baladi Ekmeğinde",
    },
    price: 60,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/potato_sandwich.jpg",
    popular: true,
  },
  {
    id: "eggplant-sandwich",
    category: "breakfast",
    name: {
      ar: "ساندويتش باذنجان مقلي بالتتبيلة",
      tr: "Özel Soslu Kızarmış Patlıcan Sandviç",
    },
    description: {
      ar: "شرائح باذنجان مقلي متبلة بالدقة المصرية والليمون في العيش المصري البلدي بالحبة الكاملة.",
      tr: "Mısır usulü sarımsaklı limonlu özel sosla marine edilmiş kızarmış patlıcan dilimleri, taze baladi ekmeğinde.",
    },
    portionLabel: {
      ar: "بالتتبيلة في العيش المصري البلدي",
      tr: "Özel Marinasyonlu • Baladi Ekmeğinde",
    },
    price: 60,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/fried_eggplant.jpg",
  },
  {
    id: "falafel-sandwich",
    category: "breakfast",
    name: {
      ar: "ساندوتش الفلافل (الطعمية)",
      tr: "Mısır Falafeli (Ta'miye) Sandviç",
    },
    description: {
      ar: "أقراص طعمية مصرية بيتي مقرمشة بالسمسم والكزبرة مع السلطة الطازجة والطحينة في العيش البلدي بالحبة الكاملة.",
      tr: "Susamlı çıtır Mısır bakla falafeli (ta'miye), taze domates-yeşillik salatası ve tahin sosuyla tam buğday baladi ekmeğinde.",
    },
    portionLabel: {
      ar: "بالعيش المصري البلدي بالحبة الكاملة",
      tr: "Tam Buğday Mısır Baladi Ekmeğinde",
    },
    price: 80,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/falafel_sandwich.jpg",
    popular: true,
  },
  {
    id: "foul-sandwich",
    category: "breakfast",
    name: {
      ar: "ساندوتش الفول",
      tr: "Mısır Usulü Ful Medames Sandviç",
    },
    description: {
      ar: "فول مصري مدمس بيتي متبل بالكمون والزيت والطحينة داخل رغيف عيش مصري بلدي بالحبة الكاملة.",
      tr: "Kimyon, zeytinyağı ve tahinle tatlandırılmış ev yapımı Mısır ful medames, taze tam buğday baladi ekmeğinde.",
    },
    portionLabel: {
      ar: "بالعيش المصري البلدي بالحبة الكاملة",
      tr: "Tam Buğday Mısır Baladi Ekmeğinde",
    },
    price: 30,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/foul_sandwich.jpg",
  },
  {
    id: "foul-tamis-box",
    category: "breakfast",
    name: {
      ar: "علبة فول تميس",
      tr: "Ful Medames Kutusu (Klasik)",
    },
    description: {
      ar: "علبة فول مصري مدمس على نار هادئة متبل بالزيت والكمون والليمون على الطريقة المصرية الأصيلة.",
      tr: "Kısık ateşte ağır ağır pişirilmiş, zeytinyağı, kimyon ve limonla tatlandırılmış geleneksel Mısır ful medames kutusu.",
    },
    portionLabel: {
      ar: "علبة فول طازجة",
      tr: "Taze Porsiyon Kutu",
    },
    price: 90,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/egyptian_breakfast.jpg",
  },
  {
    id: "foul-tahwiga-box",
    category: "breakfast",
    name: {
      ar: "علبة فول بالتحويجة",
      tr: "Özel Soslu & Sebzeli Ful Medames Kutusu",
    },
    description: {
      ar: "علبة فول مصري غنية بالتحويجة المصرية الخاصة مع الطماطم والفلفل والتوابل وزيت الزيتون.",
      tr: "Domates, biber, özel Mısır baharat karışımı (tahvige) ve zeytinyağı ile zenginleştirilmiş ev yapımı ful medames kutusu.",
    },
    portionLabel: {
      ar: "علبة فول بالتحويجة المصرية",
      tr: "Özel Baharat & Sebze Harçlı Kutu",
    },
    price: 90,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/foul_tahwiga.jpg",
    popular: true,
  },
  {
    id: "msabaha-box",
    category: "breakfast",
    name: {
      ar: "علبة المسبحة",
      tr: "Zeytinyağlı Müsebbaha (Humus) Kutusu",
    },
    description: {
      ar: "علبة مسبحة كريمية بالحمص والطحينة وزيت الزيتون البكر ورشة السماق والتوابل.",
      tr: "Nohut, tahin, sızma zeytinyağı ve sumak dokunuşuyla taze hazırlanan kremsi müsebbaha kutusu.",
    },
    portionLabel: {
      ar: "علبة مسبحة طازجة",
      tr: "Taze Porsiyon Kutu",
    },
    price: 75,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/msabaha.jpg",
  },
  {
    id: "lentil-soup-box",
    category: "breakfast",
    name: {
      ar: "علبة شوربة العدس",
      tr: "Mısır Usulü Mercimek Çorbası Kutusu",
    },
    description: {
      ar: "شوربة عدس أصفر مصرية بيتي دافئة وغنية بالخضار والكمون، مثالية لوجبة مغذية ومشبعة.",
      tr: "Sebzeler ve kimyonla harmanlanarak geleneksel Mısır usulü pişirilmiş sıcacık, besleyici ev yapımı sarı mercimek çorbası.",
    },
    portionLabel: {
      ar: "علبة شوربة عدس بيتي",
      tr: "Ev Yapımı Çorba Kutusu",
    },
    price: 80,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/lentil_soup.jpg",
  },
  {
    id: "falafel-dough-half-kilo",
    category: "breakfast",
    name: {
      ar: "نص كيلو عجينة طعمية",
      tr: "Taze Mısır Falafeli (Ta'miye) Hamuru (500 gr)",
    },
    description: {
      ar: "نصف كيلو عجينة طعمية مصرية طازجة بالفول المدشوش والخضرة والتوابل جاهزة للقلي في البيت في أي وقت.",
      tr: "Bakla, taze yeşillikler ve Mısır baharatlarıyla çekilmiş, evde dilediğiniz an kızartmaya hazır 500 gr taze falafel hamuru.",
    },
    portionLabel: {
      ar: "وزن 500 جرام (نصف كيلو)",
      tr: "500 Gram (Yarım Kilo)",
    },
    price: 100,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/falafel_dough.jpg",
  },
  {
    id: "baladi-bread-loaf",
    category: "breakfast",
    name: {
      ar: "رغيف عيش مصري بالحبة الكاملة",
      tr: "Tam Buğday Mısır Baladi Ekmeği (1 Adet)",
    },
    description: {
      ar: "عيش بلدي مصري منفوخ مخبوز طازجاً بدقيق الحبة الكاملة والردة بنظافة وشغل بيتي أصيل.",
      tr: "Tam buğday unu ve kepekle günlük taze fırınlanan geleneksel kabarık Mısır baladi ekmeği.",
    },
    portionLabel: {
      ar: "سعر الرغيف الواحد",
      tr: "Tek Ekmek Fiyatı",
    },
    price: 12.5,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/baladi_bread.jpg",
    popular: true,
  },
  {
    id: "brown-toast-400g",
    category: "breakfast",
    name: {
      ar: "400 جرام توست أسمر",
      tr: "Ev Yapımı Esmer Tam Buğday Tost Ekmeği (400 gr)",
    },
    description: {
      ar: "قالب توست أسمر صحي مخبوز في البيت بالحبة الكاملة بدون مواد حافظة، طري ومثالي للفطار.",
      tr: "Koruyucu katkı maddesi olmadan tam buğday unuyla evde fırınlanmış yumuşak ve sağlıklı 400 gr esmer tost ekmeği.",
    },
    portionLabel: {
      ar: "قالب 400 جرام",
      tr: "400 Gram Somun",
    },
    price: 50,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/brown_toast.jpg",
  },

  // =========================================================================
  // 2. Bechamel & Hawawshi — Saturday & Sunday (السبت والأحد) -> [6, 0]
  // =========================================================================
  {
    id: "bechamel-chicken-normal",
    category: "bechamel",
    name: {
      ar: "بشاميل كريمي بالدجاج نورمال",
      tr: "Kremsi Tavuklu Beşamel Soslu Fırın Makarna (Normal)",
    },
    description: {
      ar: "طاجن مكرونة فرن بصوص البشاميل الكريمي الغني وحشوة الدجاج المتبلة على الطريقة المصرية مع وجه محمّر ذهبي.",
      tr: "Mısır usulü baharatlı tavuk dolgusu ve bol kremsi beşamel sos ile altın renginde fırınlanmış ev yapımı makarna.",
    },
    portionLabel: {
      ar: "حجم نورمال فردي مشبع",
      tr: "Doyurucu Tek Kişilik Porsiyon",
    },
    price: 160,
    availableDays: [6, 0],
    availabilityBadge: {
      ar: "السبت والأحد",
      tr: "Cumartesi & Pazar",
    },
    image: "/images/dishes/bechamel_real.jpg",
    popular: true,
  },
  {
    id: "bechamel-chicken-double",
    category: "bechamel",
    name: {
      ar: "بشاميل كريمي بالدجاج دوبل",
      tr: "Kremsi Tavuklu Beşamel Soslu Fırın Makarna (Duble)",
    },
    description: {
      ar: "حجم دوبل مضاعف من المكرونة بالبشاميل الكريمي الغني وحشوة الدجاج المصرية المتبلة — مثالي للمشاركة.",
      tr: "Bol baharatlı tavuk harcı ve yoğun kremsi ev yapımı beşamel sosuyla hazırlanan büyük duble porsiyon fırın makarna.",
    },
    portionLabel: {
      ar: "حجم دوبل مضاعف",
      tr: "Büyük Duble Porsiyon",
    },
    price: 250,
    availableDays: [6, 0],
    availabilityBadge: {
      ar: "السبت والأحد",
      tr: "Cumartesi & Pazar",
    },
    image: "/images/dishes/bechamel_double.jpg",
    popular: true,
  },
  {
    id: "hawawshi-loaf",
    category: "bechamel",
    name: {
      ar: "رغيف حواوشي باللحمة المفرومة / عرايس",
      tr: "Kıymalı Mısır Havavşi (Fırınlanmış Etli Pide / Arayes)",
    },
    description: {
      ar: "رغيف عيش مصري بلدي مقرمش محشو باللحم المفروم المتبل بالبصل والفلفل والتوابل المصرية الأصيلة ومخبوز حتى القرمشة.",
      tr: "Özel Mısır baharatları, soğan ve biberle yoğrulmuş dana kıymayla doldurulup çıtırlaşana dek fırınlanmış geleneksel Havavşi.",
    },
    portionLabel: {
      ar: "رغيف حواوشي مشبع باللحم المفروم",
      tr: "Bol Kıymalı Tam Ekmek",
    },
    price: 200,
    availableDays: [6, 0],
    availabilityBadge: {
      ar: "السبت والأحد",
      tr: "Cumartesi & Pazar",
    },
    image: "/images/dishes/hawawshi.jpg",
    popular: true,
  },

  // =========================================================================
  // 3. Homemade Mahshi — Tuesday & Wednesday (الثلاثاء والأربعاء) -> [2, 3]
  // =========================================================================
  {
    id: "mahshi-cabbage-veg",
    category: "mahshi",
    name: {
      ar: "محشي ملفوف (15 حبة)",
      tr: "Ev Yapımı Lahana Sarması (15 Adet - Etsiz)",
    },
    description: {
      ar: "وجبة محشي ملفوف بيتي ملفوف بعناية بخلطة الأرز المصري مع الطماطم المسبكة والشبت والبقدونس والكزبرة الطازجة.",
      tr: "Taze dereotu, maydanoz, kişniş ve özel domates soslu Mısır pirinci harcıyla özenle sarılmış 15 adet ev yapımı lahana sarması.",
    },
    portionLabel: {
      ar: "الوجبة 15 حبة — بدون لحمة",
      tr: "15 Adet — Etsiz",
    },
    price: 150,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_cabbage_meal.jpg",
    popular: true,
  },
  {
    id: "mahshi-cabbage-meat",
    category: "mahshi",
    name: {
      ar: "محشي ملفوف باللحمة المفرومة (15 حبة)",
      tr: "Kıymalı Ev Yapımı Lahana Sarması (15 Adet)",
    },
    description: {
      ar: "محشي ملفوف بيتي غني باللحمة المفرومة المتبلة والأرز المصري بالخضرة الطازجة والتسبيكة المصرية الأصيلة.",
      tr: "Özel baharatlı dana kıyma, taze yeşillikler ve Mısır pirinci ile hazırlanıp kısık ateşte pişirilen 15 adet kıymalı lahana sarması.",
    },
    portionLabel: {
      ar: "الوجبة 15 حبة — باللحمة المفرومة",
      tr: "15 Adet — Kıymalı",
    },
    price: 225,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_cabbage_meal.jpg",
  },
  {
    id: "mahshi-grape-veg",
    category: "mahshi",
    name: {
      ar: "محشي ورق عنب يبرق (12 حبة)",
      tr: "Zeytinyağlı Yaprak Sarması / Yabrak (12 Adet - Etsiz)",
    },
    description: {
      ar: "أصابع محشي ورق عنب يبرق طرية بخلطة المحشي المصرية الأصيلة وعصير الليمون وزيت الزيتون.",
      tr: "Taze limon suyu, zeytinyağı ve aromatik Mısır baharatlı pirinç harcıyla sarılmış 12 adet yumuşacık ev yapımı yaprak sarması.",
    },
    portionLabel: {
      ar: "يبرق: الوجبة 12 حبة — بدون لحمة",
      tr: "12 Adet — Etsiz Yabrak",
    },
    price: 180,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/grape_leaves_real.jpg",
    popular: true,
  },
  {
    id: "mahshi-grape-meat",
    category: "mahshi",
    name: {
      ar: "محشي ورق عنب باللحمة المفرومة (12 حبة)",
      tr: "Kıymalı Yaprak Sarması (12 Adet)",
    },
    description: {
      ar: "محشي ورق عنب محشو باللحمة المفرومة المتبلة والأرز المصري ومطهو على نار هادئة مع الليمون.",
      tr: "Baharatlı dana kıyma ve pirinç dolgusuyla hazırlanan, limon eşliğinde kısık ateşte pişmiş 12 adet kıymalı yaprak sarması.",
    },
    portionLabel: {
      ar: "الوجبة 12 حبة — باللحمة المفرومة",
      tr: "12 Adet — Kıymalı",
    },
    price: 240,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/grape_leaves_real.jpg",
  },
  {
    id: "mahshi-pepper-veg",
    category: "mahshi",
    name: {
      ar: "محشي فلفل رومي (5 حبات)",
      tr: "Ev Yapımı Dolmalık Biber Dolması (5 Adet - Etsiz)",
    },
    description: {
      ar: "فلفل رومي طازج محشو بخلطة الأرز المصري والخضرة والتسبيكة البيتية الغنية المطهوة على الهادي.",
      tr: "Zengin domates soslu ve taze yeşillikli Mısır pirinci harcıyla doldurulmuş 5 adet taze dolmalık biber dolması.",
    },
    portionLabel: {
      ar: "الوجبة 5 حبات — بدون لحمة",
      tr: "5 Adet — Etsiz",
    },
    price: 125,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/stuffed_pepper_real.jpg",
  },
  {
    id: "mahshi-pepper-meat",
    category: "mahshi",
    name: {
      ar: "محشي فلفل رومي باللحمة المفرومة (5 حبات)",
      tr: "Kıymalı Dolmalık Biber Dolması (5 Adet)",
    },
    description: {
      ar: "فلفل رومي طازج محشو باللحمة المفرومة المتبلة والأرز المصري بالخضرة في صوص الطماطم البيتي.",
      tr: "Özel baharatlı dana kıyma, taze yeşillikler ve pirinç dolgusuyla ev yapımı domates sosunda pişmiş 5 adet biber dolması.",
    },
    portionLabel: {
      ar: "الوجبة 5 حبات — باللحمة المفرومة",
      tr: "5 Adet — Kıymalı",
    },
    price: 200,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/stuffed_pepper_real.jpg",
  },

  // =========================================================================
  // 4. Egyptian Koshari — Thursday & Friday (الخميس والجمعة) -> [4, 5]
  // =========================================================================
  {
    id: "koshari-normal",
    category: "koshari",
    name: {
      ar: "وجبة كشري نورمال",
      tr: "Otantik Mısır Kuşerisi / Koshari (Normal)",
    },
    description: {
      ar: "طبق الكشري المصري الأصيل بالأرز والعدس بجبة والمكرونة والحمص مع الصلصة المسبكة والبصل المقرمش والدقة والشطة.",
      tr: "Pirinç, yeşil mercimek, makarna, nohut, özel domates sosu, çıtır karamelize soğan ve sarımsaklı-sirkeli sosuyla geleneksel Mısır Kuşerisi.",
    },
    portionLabel: {
      ar: "وجبة نورمال مع الصلصة والدقة والشطة",
      tr: "Normal Porsiyon (Sos & Çıtır Soğan Dahil)",
    },
    price: 180,
    availableDays: [4, 5],
    availabilityBadge: {
      ar: "الخميس والجمعة",
      tr: "Perşembe & Cuma",
    },
    image: "/images/dishes/koshari_normal.jpg",
    popular: true,
  },
  {
    id: "koshari-double",
    category: "koshari",
    name: {
      ar: "وجبة كشري دوبل",
      tr: "Otantik Mısır Kuşerisi / Koshari (Duble)",
    },
    description: {
      ar: "حجم دوبل كبير ومشبع من الكشري المصري الطازج مع كمية وفيرة من البصل المقرمش والحمص والصلصة والدقة.",
      tr: "Bol çıtır soğanı, nohutu, özel domates sosu ve sarımsaklı sirkeli sosuyla doyurucu büyük duble porsiyon Mısır Kuşerisi.",
    },
    portionLabel: {
      ar: "وجبة دوبل كبيرة مشبعة",
      tr: "Büyük Duble Porsiyon",
    },
    price: 220,
    availableDays: [4, 5],
    availabilityBadge: {
      ar: "الخميس والجمعة",
      tr: "Perşembe & Cuma",
    },
    image: "/images/dishes/koshari_double.jpg",
  },

  // =========================================================================
  // 5. Desserts & Bakery (حلويات ومخبوزات) — Available All Week -> [0..6]
  // =========================================================================
  {
    id: "basbousa-peanut-piece",
    category: "desserts",
    name: {
      ar: "بسبوسة بالفول السوداني (القطعة)",
      tr: "Yer Fıstıklı Mısır Basbusa Tatlısı (Dilim)",
    },
    description: {
      ar: "قطعة بسبوسة مصرية بيتي مرملة ذهبية اللون مسقية بالشربات المضبوط ومزينة بالفول السوداني المحمص.",
      tr: "Tam kıvamında şerbetle tatlandırılmış, kavrulmuş yer fıstığı ile süslenmiş altın renginde geleneksel Mısır Basbusa dilimi.",
    },
    portionLabel: {
      ar: "قطعة واحدة طازجة",
      tr: "Taze Tek Dilim",
    },
    price: 90,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_piece.jpg",
  },
  {
    id: "basbousa-peanut-kilo",
    category: "desserts",
    name: {
      ar: "بسبوسة بالفول السوداني (الكيلو)",
      tr: "Yer Fıstıklı Mısır Basbusa Tatlısı (1 Kg)",
    },
    description: {
      ar: "كيلو بسبوسة مصرية بيتي طازجة بالسمن والشربات المضبوط والفول السوداني المحمص — مثالية للعائلة والضيافة.",
      tr: "Aile sofraları ve misafir ikramları için ideal, tam kıvamında şerbetli ve fıstıklı 1 kg taze ev yapımı Basbusa.",
    },
    portionLabel: {
      ar: "وزن 1 كيلو كامل",
      tr: "1 Kilogram Tepsi / Kutu",
    },
    price: 220,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_kilo.jpg",
    popular: true,
  },
  {
    id: "basbousa-cream-piece",
    category: "desserts",
    name: {
      ar: "بسبوسة بالقشطة (القطعة)",
      tr: "Kaymaklı / Kremalı Basbusa Tatlısı (Dilim)",
    },
    description: {
      ar: "قطعة بسبوسة مصرية فاخرة محشوة بطبقة قشطة بيتية غنية وناعمة ومسقية بالشربات الدافئ.",
      tr: "Ortasında yoğun ev yapımı kaymak/krema katmanı bulunan, şerbetli özel Mısır Basbusa dilimi.",
    },
    portionLabel: {
      ar: "قطعة محشوة بالقشطة",
      tr: "Kaymak Dolgulu Tek Dilim",
    },
    price: 110,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_cream.jpg",
  },
  {
    id: "basbousa-cream-kilo",
    category: "desserts",
    name: {
      ar: "بسبوسة بالقشطة (الكيلو)",
      tr: "Kaymaklı / Kremalı Basbusa Tatlısı (1 Kg)",
    },
    description: {
      ar: "كيلو بسبوسة بالقشطة الغنية مخبوزة طازجة بالطلب لعشاق الحلويات الشرقية الفاخرة في الجمعات والمناسبات.",
      tr: "Özel günler ve davetler için siparişe özel taze fırınlanan, bol kaymak dolgulu 1 kg lüks Mısır Basbusa tatlısı.",
    },
    portionLabel: {
      ar: "وزن 1 كيلو محشو بالقشطة",
      tr: "1 Kilogram Kaymak Dolgulu",
    },
    price: 320,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_cream.jpg",
  },
  {
    id: "rice-pudding-tagine",
    category: "desserts",
    name: {
      ar: "طاجن الرز بلبن",
      tr: "Fırınlanmış Mısır Sütlacı (Ruz bi-Laban)",
    },
    description: {
      ar: "طاجن أرز بلبن مصري كريمي مخبوز في الفرن بوجه محمّر شهي على طريقة محلات الحلويات المصرية.",
      tr: "Üzeri fırında nar gibi kızartılmış, tam kıvamında kremsi geleneksel Mısır fırın sütlacı.",
    },
    portionLabel: {
      ar: "طاجن فرن طازج",
      tr: "Fırınlanmış Tek Kişilik Kase",
    },
    price: 70,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/rice_pudding.jpg",
    popular: true,
  },
  {
    id: "maamoul-dates-half-kilo",
    category: "desserts",
    name: {
      ar: "معمول التمر (نص كيلو)",
      tr: "Hurmalı Ev Yapımı Mamül Kurabiyesi (500 gr)",
    },
    description: {
      ar: "نصف كيلو معمول بيتي ناعم يذوب في الفم محشو بعجوة التمر الفاخرة ومخبوز طازجاً بالطلب.",
      tr: "Yumuşacık hamuru ve bol hurma ezmesi dolgusuyla ağızda dağılan, siparişe özel taze fırınlanmış 500 gr hurmalı mamül.",
    },
    portionLabel: {
      ar: "نص كيلو (500 جرام)",
      tr: "500 Gram (Yarım Kilo)",
    },
    price: 250,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/maamoul_real.jpg",
    popular: true,
  },
  {
    id: "fayesh-veg-ghee",
    category: "desserts",
    name: {
      ar: "فايش صعيدي اقتصادي (سمن نباتي - نص كيلو)",
      tr: "Geleneksel Saidi Fayeş Peksimeti (Bitkisel Yağlı - 500 gr)",
    },
    description: {
      ar: "نصف كيلو فايش صعيدي مصري مقرمش وهش بالسمن النباتي والتخمير الأصلي، مثالي مع الشاي والحليب.",
      tr: "Çay ve süt yanında harika giden, geleneksel mayalama yöntemiyle bitkisel yağda hazırlanmış 500 gr çıtır Mısır Fayeş peksimeti.",
    },
    portionLabel: {
      ar: "اقتصادي بالسمن النباتي — نص كيلو",
      tr: "Bitkisel Yağlı — 500 Gram",
    },
    price: 180,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/fayesh_real.jpg",
  },
  {
    id: "fayesh-baladi-ghee",
    category: "desserts",
    name: {
      ar: "فايش صعيدي بالسمن البلدي (نص كيلو)",
      tr: "Tereyağlı / Sade Yağlı Saidi Fayeş Peksimeti (500 gr)",
    },
    description: {
      ar: "نصف كيلو فايش صعيدي فاخر مخبوز بالسمن البلدي الأصلي لنكهة صعيدية غنية وقرمشة لا تُقاوم.",
      tr: "Gerçek tereyağı / sade yağ (semn baladi) aromasıyla fırınlanmış, zengin lezzetli ve kıtır 500 gr özel Saidi Fayeş.",
    },
    portionLabel: {
      ar: "بالسمن البلدي — نص كيلو",
      tr: "Sade Yağlı (Semn Baladi) — 500 Gram",
    },
    price: 290,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/fayesh_real.jpg",
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "orman_park",
    name: {
      ar: "استلام عند Orman Park",
      tr: "Orman Park Teslim Noktası (Gel-Al)",
    },
    subtitle: {
      ar: "استلام مباشر بدون رسوم توصيل",
      tr: "Teslimat ücreti olmadan doğrudan teslim",
    },
    fee: 0,
  },
  {
    id: "kampus",
    name: {
      ar: "توصيل إلى الكامبوس (Serdivan / Sakarya Üniversitesi Kampüs)",
      tr: "Kampüs Bölgesine Teslimat (Serdivan / Sakarya Üniversitesi Kampüs)",
    },
    subtitle: {
      ar: "توصيل لباب السكن أو الجامعة في سرديفان",
      tr: "Serdivan ve üniversite çevresine adrese teslimat",
    },
    fee: 80,
  },
  {
    id: "carsi",
    name: {
      ar: "توصيل إلى الشارشي (Çarşı / Adapazarı Merkez)",
      tr: "Çarşı Bölgesine Teslimat (Çarşı / Adapazarı Merkez)",
    },
    subtitle: {
      ar: "توصيل لوسط مدينة أدابازاري والشارشي",
      tr: "Adapazarı Merkez ve Çarşı bölgesine adrese teslimat",
    },
    fee: 80,
  },
];

export const CATERING_DISH_SUGGESTIONS: { id: string; label: LocalizedText }[] = [
  {
    id: "catering-bechamel",
    label: {
      ar: "صواني بشاميل كريمي بالدجاج وحواوشي",
      tr: "Tavuklu Beşamel Fırın Makarna Tepsisi & Havavşi",
    },
  },
  {
    id: "catering-cabbage",
    label: {
      ar: "محشي ملفوف بيتي (سادة / باللحمة المفرومة)",
      tr: "Ev Yapımı Lahana Sarması (Etsiz / Kıymalı)",
    },
  },
  {
    id: "catering-grape",
    label: {
      ar: "محشي ورق عنب يبرق (سادة / باللحمة المفرومة)",
      tr: "Mısır Usulü Yaprak Sarması (Etsiz / Kıymalı)",
    },
  },
  {
    id: "catering-pepper",
    label: {
      ar: "محشي فلفل رومي (سادة / باللحمة المفرومة)",
      tr: "Dolmalık Biber Dolması (Etsiz / Kıymalı)",
    },
  },
  {
    id: "catering-koshari",
    label: {
      ar: "وجبات وصواني كشري مصري أصلي",
      tr: "Otantik Mısır Kuşerisi (Koshari) İkramı",
    },
  },
  {
    id: "catering-breakfast",
    label: {
      ar: "بوكسات فطار مصري (فول، طعمية، مسبحة، عيش بلدي)",
      tr: "Mısır Kahvaltı İkramları (Ful, Falafel, Baladi Ekmeği)",
    },
  },
  {
    id: "catering-basbousa",
    label: {
      ar: "صواني بسبوسة (بالسوداني / بالقشطة) ومعمول تمر",
      tr: "Basbusa Tepsisi (Fıstıklı / Kaymaklı) & Hurmalı Mamül",
    },
  },
  {
    id: "catering-custom-egyptian",
    label: {
      ar: "أصناف مصرية خاصة للعزومات (بالاتفاق)",
      tr: "Davetlere Özel Ekstra Mısır Yemekleri",
    },
  },
];
