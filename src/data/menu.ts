import { DeliveryZone, LocalizedText, MenuItem } from "@/types/kitchen";

export const KITCHEN_WHATSAPP_RAW = "905515137827";
export const KITCHEN_WHATSAPP_DISPLAY = "+90 551 513 78 27";
export const KITCHEN_WHATSAPP_LINK = `https://wa.me/${KITCHEN_WHATSAPP_RAW}`;
export const KITCHEN_WHATSAPP_GROUP_LINK =
  "https://chat.whatsapp.com/H43N40K3YgZK9PUlew5tmQ";
export const KITCHEN_TEL_LINK = `tel:+${KITCHEN_WHATSAPP_RAW}`;

const EGGPLANT_PEPPER_VARIANTS = [
  {
    id: "mixed",
    label: {
      ar: "مشكل (باذنجان وفلفل)",
      tr: "Karışık (Patlıcan & Biber)",
    },
  },
  {
    id: "eggplant",
    label: {
      ar: "باذنجان فقط",
      tr: "Sadece Patlıcan",
    },
  },
  {
    id: "pepper",
    label: {
      ar: "فلفل رومي فقط",
      tr: "Sadece Dolmalık Biber",
    },
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Saturday & Sunday Offers (Macarona Bechamel) -> Sun=0, Sat=6
  {
    id: "bechamel-chicken-normal",
    category: "bechamel",
    name: {
      ar: "مكرونة بشاميل بالفراخ نورمال",
      tr: "Tavuklu Beşamel Soslu Fırın Makarna (Normal)",
    },
    description: {
      ar: "طاجن مكرونة قلم مخبوز في الفرن بحشوة الفراخ المتبلة على الطريقة المصرية وطبقة بشاميل كريمية ذهبية.",
      tr: "Mısır usulü özel baharatlı tavuk dolgusu ve altın renginde kızarmış kremsi beşamel sos ile fırınlanmış ev yapımı makarna.",
    },
    portionLabel: {
      ar: "حجم نورمال فردي مشبع",
      tr: "Doyurucu Tek Kişilik Porsiyon",
    },
    price: 70,
    originalPrice: 90,
    availableDays: [6, 0],
    availabilityBadge: {
      ar: "السبت والأحد",
      tr: "Cumartesi & Pazar",
    },
    image: "/images/dishes/bechamel_normal.jpg",
    popular: true,
  },
  {
    id: "bechamel-chicken-double",
    category: "bechamel",
    name: {
      ar: "مكرونة بشاميل بالفراخ دبل",
      tr: "Tavuklu Beşamel Soslu Fırın Makarna (Duble)",
    },
    description: {
      ar: "حجم مضاعف غني بحشوة الفراخ المصرية المتبلة مع صوص البشاميل البيتي الطازج ووجه محمّر شهي.",
      tr: "Bol baharatlı Mısır usulü tavuk harcı ve taze ev yapımı beşamel sosuyla hazırlanan büyük duble porsiyon fırın makarna.",
    },
    portionLabel: {
      ar: "حجم دبل عائلي / مضاعف",
      tr: "Büyük Duble Porsiyon",
    },
    price: 110,
    originalPrice: 140,
    availableDays: [6, 0],
    availabilityBadge: {
      ar: "السبت والأحد",
      tr: "Cumartesi & Pazar",
    },
    image: "/images/dishes/bechamel_double.jpg",
    popular: true,
  },

  // 2. Tuesday & Wednesday Offers (Homemade Mahshi) -> Tue=2, Wed=3
  {
    id: "mahshi-cabbage-veg",
    category: "mahshi",
    name: {
      ar: "طبق محشي ملفوف (20 حبة) بدون لحمة",
      tr: "Ev Yapımı Lahana Sarması (20 Adet - Etsiz)",
    },
    description: {
      ar: "أصابع محشي كرنب (ملفوف) ملفوفة بعناية بخلطة الأرز المصري مع الطماطم المسبكة والشبت والبقدونس والكزبرة الطازجة.",
      tr: "Taze dereotu, maydanoz, kişniş ve özel domates soslu Mısır pirinci harcıyla özenle sarılmış 20 adet ev yapımı lahana sarması.",
    },
    portionLabel: {
      ar: "20 حبة — بدون لحمة",
      tr: "20 Adet — Etsiz",
    },
    price: 140,
    originalPrice: 160,
    extraPiecePrice: 8,
    extraPieceLabel: {
      ar: "الحبة الإضافية: 8 ليرة",
      tr: "Ekstra Adet: 8 TL",
    },
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_cabbage_veg.jpg",
    popular: true,
  },
  {
    id: "mahshi-cabbage-meat",
    category: "mahshi",
    name: {
      ar: "طبق محشي ملفوف (20 حبة) باللحمة",
      tr: "Ev Yapımı Etli Lahana Sarması (20 Adet - Kıymalı)",
    },
    description: {
      ar: "محشي ملفوف بيتي غني باللحم المفروم المتبل والأرز المصري بالخضرة الطازجة والصلصة المصرية الأصيلة.",
      tr: "Özel baharatlı dana kıyma, taze yeşillikler ve Mısır pirinci ile hazırlanıp ağır ateşte pişirilen 20 adet etli lahana sarması.",
    },
    portionLabel: {
      ar: "20 حبة — باللحمة",
      tr: "20 Adet — Etli / Kıymalı",
    },
    price: 195,
    originalPrice: 240,
    extraPiecePrice: 12,
    extraPieceLabel: {
      ar: "الحبة الإضافية: 12 ليرة",
      tr: "Ekstra Adet: 12 TL",
    },
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_cabbage_meat.jpg",
  },
  {
    id: "mahshi-grape-veg",
    category: "mahshi",
    name: {
      ar: "طبق محشي ورق عنب (15 أو 20 حبة) بدون لحمة",
      tr: "Ev Yapımı Yaprak Sarması (15 veya 20 Adet - Etsiz)",
    },
    description: {
      ar: "ورق عنب طري بخلطة المحشي المصرية الأصيلة مع عصير الليمون الطازج وزيت الزيتون والأعشاب العطرية.",
      tr: "Taze limon suyu, zeytinyağı ve aromatik Mısır baharatlı pirinç harcıyla sarılmış yumuşacık ev yapımı yaprak sarması.",
    },
    portionLabel: {
      ar: "15 أو 20 حبة — بدون لحمة",
      tr: "15 veya 20 Adet — Etsiz",
    },
    price: 160,
    originalPrice: 200,
    extraPiecePrice: 10,
    extraPieceLabel: {
      ar: "الحبة الإضافية: 10 ليرة",
      tr: "Ekstra Adet: 10 TL",
    },
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_grape_veg.jpg",
    popular: true,
  },
  {
    id: "mahshi-grape-meat",
    category: "mahshi",
    name: {
      ar: "طبق محشي ورق عنب (15 أو 20 حبة) باللحمة",
      tr: "Etli Yaprak Sarması (15 veya 20 Adet - Kıymalı)",
    },
    description: {
      ar: "أصابع ورق عنب محشوة باللحم المفروم والأرز المتبل، مطهوة على نار هادئة مع شرائح الليمون لطعم مصري لا يُقاوم.",
      tr: "Baharatlı kıyma ve pirinç dolgusuyla hazırlanan, limon dilimleri eşliğinde kısık ateşte pişmiş nefis etli yaprak sarması.",
    },
    portionLabel: {
      ar: "15 أو 20 حبة — باللحمة",
      tr: "15 veya 20 Adet — Etli / Kıymalı",
    },
    price: 230,
    originalPrice: 280,
    extraPiecePrice: 14,
    extraPieceLabel: {
      ar: "الحبة الإضافية: 14 ليرة",
      tr: "Ekstra Adet: 14 TL",
    },
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_grape_meat.jpg",
  },
  {
    id: "mahshi-eggplant-veg",
    category: "mahshi",
    name: {
      ar: "طبق محشي باذنجان أو فلفل رومي (6 أو 12 حبة) بدون لحمة",
      tr: "Patlıcan veya Dolmalık Biber Dolması (6 veya 12 Adet - Etsiz)",
    },
    description: {
      ar: "باذنجان وفلفل رومي طازج محشو بخلطة الأرز المصري والخضرة والتسبيكة البيتية الغنية، حسب اختيارك مشكل أو صنف واحد.",
      tr: "Zengin domates soslu ve taze yeşillikli Mısır pirinci harcıyla doldurulmuş taze patlıcan veya dolmalık biber dolması.",
    },
    portionLabel: {
      ar: "6 أو 12 حبة — بدون لحمة",
      tr: "6 veya 12 Adet — Etsiz",
    },
    price: 150,
    originalPrice: 180,
    extraPiecePrice: 15,
    extraPieceLabel: {
      ar: "الحبة الإضافية: 15 ليرة",
      tr: "Ekstra Adet: 15 TL",
    },
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_eggplant_veg.jpg",
    variants: EGGPLANT_PEPPER_VARIANTS,
  },
  {
    id: "mahshi-eggplant-meat",
    category: "mahshi",
    name: {
      ar: "طبق محشي باذنجان أو فلفل رومي (6 أو 12 حبة) باللحمة",
      tr: "Etli Patlıcan veya Dolmalık Biber Dolması (6 veya 12 Adet - Kıymalı)",
    },
    description: {
      ar: "محشي باذنجان أو فلفل رومي محشو باللحم المفروم المتبل والأرز المصري بالخضرة في صوص الطماطم البيتي الشهي.",
      tr: "Özel baharatlı kıyma, taze otlar ve pirinç dolgusuyla ev yapımı domates sosunda pişirilmiş patlıcan veya biber dolması.",
    },
    portionLabel: {
      ar: "6 أو 12 حبة — باللحمة",
      tr: "6 veya 12 Adet — Etli / Kıymalı",
    },
    price: 230,
    originalPrice: 290,
    availableDays: [2, 3],
    availabilityBadge: {
      ar: "الثلاثاء والأربعاء",
      tr: "Salı & Çarşamba",
    },
    image: "/images/dishes/mahshi_eggplant_meat.jpg",
    variants: EGGPLANT_PEPPER_VARIANTS,
  },

  // 3. Available All Week (Desserts) -> 0..6
  {
    id: "basbousa-piece",
    category: "desserts",
    name: {
      ar: "بسبوسة بيتي (القطعة)",
      tr: "Ev Yapımı Mısır Basbusa Tatlısı (Dilim)",
    },
    description: {
      ar: "قطعة بسبوسة مصرية بيتي مرملة ذهبية اللون مسقية بالشربات الدافئ ومزينة بالفول السوداني المحمص.",
      tr: "Sıcak şerbetle tatlandırılmış, kavrulmuş yer fıstığı ile süslenmiş altın renginde geleneksel Mısır irmik tatlısı dilimi.",
    },
    portionLabel: {
      ar: "قطعة واحدة طازجة",
      tr: "Taze Tek Dilim",
    },
    price: 80,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_piece.jpg",
  },
  {
    id: "basbousa-kilo",
    category: "desserts",
    name: {
      ar: "بسبوسة بيتي (الكيلو أو أكثر)",
      tr: "Ev Yapımı Mısır Basbusa Tatlısı (1 Kg ve Üzeri)",
    },
    description: {
      ar: "صينية بسبوسة مصرية بيتي طازجة بالسمن والشربات المضبوط والفول السوداني — مثالية للعائلة والجمعات (سعر الكيلو في العرض).",
      tr: "Aile buluşmaları ve misafir sofraları için ideal, tam kıvamında şerbetli ve fıstıklı taze ev yapımı Basbusa (kampanyalı kg fiyatı).",
    },
    portionLabel: {
      ar: "سعر الكيلو (1 كجم أو مضاعفاته)",
      tr: "Kilogram Fiyatı (1 Kg ve Katları)",
    },
    price: 150,
    originalPrice: 180,
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    availabilityBadge: {
      ar: "متاح طوال الأسبوع",
      tr: "Tüm Hafta Mevcut",
    },
    image: "/images/dishes/basbousa_kilo.jpg",
    popular: true,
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
      ar: "صواني مكرونة بشاميل بالفراخ",
      tr: "Tavuklu Beşamel Soslu Fırın Makarna Tepsisi",
    },
  },
  {
    id: "catering-cabbage",
    label: {
      ar: "محشي ملفوف بيتي (سادة / باللحمة)",
      tr: "Ev Yapımı Lahana Sarması (Etsiz / Etli)",
    },
  },
  {
    id: "catering-grape",
    label: {
      ar: "محشي ورق عنب مصري (سادة / باللحمة)",
      tr: "Mısır Usulü Yaprak Sarması (Etsiz / Etli)",
    },
  },
  {
    id: "catering-eggplant-pepper",
    label: {
      ar: "محشي باذنجان وفلفل رومي مشكل",
      tr: "Karışık Patlıcan & Biber Dolması",
    },
  },
  {
    id: "catering-basbousa",
    label: {
      ar: "صواني بسبوسة بيتي بالمكسرات/السوداني",
      tr: "Ev Yapımı Fıstıklı Basbusa Tatlısı Tepsisi",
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
