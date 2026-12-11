/* ============================================================
   الملف ده هو المكان الوحيد لتغيير الأسعار أو المنتجات.
   غيّر رقم price بس، وهو بيتغير في الموقع كله (اللاندينج والشوب).
   كل الأسعار بالجنيه المصري.
   ============================================================ */

const CONFIG = {
  whatsapp: "201278828636",          // ← رقم الواتساب اللي هيستقبل الأوردرات (بصيغة 20...)
  instagram: "tale.handmade.eg",
  freeShipFrom: 750,                 // شحن مجاني فوق كام
  shipDays: "2 لـ 4 أيام عمل",
  city: "بورسعيد، ومبنشحن لكل مصر"
};

const CATEGORIES = [
  { id: "personal", name: "ريزن بالاسم" },
  { id: "keys",     name: "مفاتيح بالاسم" },
  { id: "plaques",  name: "بلاحات وعيديات" },
  { id: "serve",    name: "صواني وستاندات" },
  { id: "candles",  name: "شموع مشكلة" }
];

const PRODUCTS = [
  /* ---------- ريزن بالاسم ---------- */
  { id: "tray-wedding", cat: "personal", name: "صينية تاريخ الفرح",
    line: "اسمين وتاريخ، دهب وورق دهب على الحرف", price: 1450,
    img: "tray-wedding", badge: "الأكثر طلباً" },

  { id: "domino-set", cat: "personal", name: "طقم دومينو بالاسم في بوكس",
    line: "بوكس مقفول، والاسم على الغطا وعلى كل حجر", price: 2200,
    img: "domino-set", badge: "أعلى قطعة" },

  { id: "home-blessing", cat: "personal", name: "لوحة البيت الجديد",
    line: "دعاء البيت واسمين وتاريخ، على ستاند", price: 850,
    img: "home-blessing" },

  { id: "quran", cat: "personal", name: "لوحة ختم القرآن",
    line: "آية واسم الخاتم، حرف دهب وحواف جليتر", price: 800,
    img: "quran" },

  { id: "xoxo", cat: "personal", name: "لعبة XOXO ريزن",
    line: "بتتعمل بأي اسمين بدل X و O", price: 850,
    img: "xoxo", img2: "xoxo2" },

  /* ---------- مفاتيح بالاسم ---------- */
  { id: "key-portrait", cat: "keys", name: "ميدالية اسم بصورتك",
    line: "رسم بورتريه بالاسم، إطار فضي", price: 320,
    img: "key-portrait" },

  { id: "key-candy", cat: "keys", name: "مفتاح كاندي بالاسم",
    line: "شكل بونبوني، الاسم بالدهب، سلسلة دهب", price: 180,
    img: "key-candy-hand", badge: "الأكثر مبيعاً" },

  { id: "key-shield", cat: "keys", name: "مفتاح اسم شكل درع",
    line: "اسم عربي أو إنجليزي، دهب فليك وسلسلة دهب", price: 150,
    img: "key-shield" },

  { id: "key-sheep", cat: "keys", name: "مفتاح خروف العيد",
    line: "موسمي للعيد، كريمي أو موف", price: 140,
    img: "key-sheep" },

  { id: "key-pack", cat: "keys", name: "سيت 5 مفاتيح بالاسم",
    line: "كل واحد على كارت ومغلف، جاهزين هدية", price: 650,
    img: "key-cards", badge: "توفير" },

  { id: "candy-pack", cat: "keys", name: "سيت 5 كاندي بالاسم",
    line: "ألوان مشكلة، كل واحد في كيس", price: 500,
    img: "candy-flat" },

  /* ---------- بلاحات وعيديات ---------- */
  { id: "plaque-eidiyah", cat: "plaques", name: "عيدية بفيشة فلوس",
    line: "العيدية ملفوفة في الفيونكة، والاسم على البلاحة", price: 220,
    img: "plaque-eidiyah", badge: "للعيد" },

  { id: "plaque-birthday", cat: "plaques", name: "بلاحة عيد ميلاد سعيد",
    line: "روز جولد أو كحلي، حرف دهب", price: 250,
    img: "plaque-birthday" },

  { id: "plaque-congrats", cat: "plaques", name: "بلاحة مبروك سعيدة",
    line: "وردي بفيونكة، ومعاها فيشة فلوس", price: 220,
    img: "plaque-congrats" },

  { id: "plaque-blue", cat: "plaques", name: "بلاحة اسم أزرق",
    line: "اللون حسب الطلب، حرف دهب ودهب فليك", price: 200,
    img: "plaque-blue" },

  { id: "plaque-colors", cat: "plaques", name: "بلاحة عيد ميلاد، لون واحد",
    line: "أحمر، أخضر، فضي، بنفسجي، وردي", price: 180,
    img: "plaque-colors" },

  { id: "plaque-set", cat: "plaques", name: "سيت 5 بلاحات",
    line: "ألوان مشكلة، كل واحدة بفيونكة", price: 900,
    img: "plaque-set", badge: "توفير" },

  /* ---------- صواني وستاندات ---------- */
  { id: "stand", cat: "serve", name: "ستاند 3 أدوار",
    line: "أطباق ريزن أبيض بدهب فليك، أرضية دهب", price: 1600,
    img: "stand" },

  /* ---------- شموع مشكلة ---------- */
  { id: "candle-flowers", cat: "candles", name: "طقم داليا ووردة",
    line: "قطعتين مشكلين، شمع صويا", price: 380,
    img: "candle-flowers" },

  { id: "candle-daisy", cat: "candles", name: "طقم ديزي 3 قطع",
    line: "برتقالي وكريمي وخوخي", price: 330,
    img: "candle-daisy" },

  { id: "candle-pumpkin", cat: "candles", name: "شمعة القرع",
    line: "قرعة صغيرة على كوب شمع كريمي", price: 260,
    img: "candle-pumpkin" },

  { id: "candle-rose", cat: "candles", name: "شمعة وردة صفراء",
    line: "وردة واحدة بحجم اليد", price: 220,
    img: "candle-rose" }
];
