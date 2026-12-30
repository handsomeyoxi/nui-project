// 商品（製作案例）與商品評論的共用假資料：gallery.html、product.html 共用　負責人：陳
// AI 輔助說明：本檔的示意文字與評論內容由 Claude 協助撰寫，欄位結構由組員規劃。
// 乙班：PRODUCTS 對應資料庫的商品資料，PRODUCT_REVIEWS 對應商品評論資料表（商品編號、會員、分數 1～5、留言、日期）

// 六種風格的介紹與代表照片
const STYLE_INFO = {
  casual:   { desc: "寬鬆舒適、好搭配，日常穿也不費力。", fit: "重視舒適、喜歡輕鬆穿搭的人", color: "#b9a88c", photo: "images/home/style-categories/casual.png" },
  formal:   { desc: "俐落剪裁與挺版線條，展現專業感。", fit: "上班族、需要出席正式場合的人", color: "#2b2d33", photo: "images/home/style-categories/formal.png" },
  avant:    { desc: "不對稱、解構與誇張比例，打破常規。", fit: "想表達個性、勇於嘗試的人", color: "#5a4e63", photo: "images/home/style-categories/avant-garde.png" },
  street:   { desc: "寬版、層次與運動元素，態度鮮明。", fit: "喜歡潮流文化與街頭穿搭的人", color: "#3f5168", photo: "images/home/style-categories/street.png" },
  minimal:  { desc: "少即是多，用乾淨線條與中性色呈現質感。", fit: "喜歡簡單耐看、不追流行的人", color: "#cfcac1", photo: "images/home/style-categories/minimal.png" },
  japanese: { desc: "寬袖、交領與自然材質，帶有和服的靈感。", fit: "喜歡東方元素與沉靜氛圍的人", color: "#7b6a58", photo: "images/home/style-categories/japanese.png" }
};

// 服裝基本價格（與 customize.html 一致）
const CLOTHING_PRICES = { "T-Shirt": 500, "Shirt": 800, "Pants": 1000, "Jacket": 1800, "Coat": 2500, "Set-up": 3000 };

// 商品：featured 精選；date 用來排序最新作品
const PRODUCTS = [
  { id: 101, title: "週末寬版襯衫", style: "casual", type: "Shirt", fabric: "linen", featured: true, date: "2026-12-10",
    desc: "落肩寬版剪裁搭配亞麻布料，透氣不貼身，週末出門或居家都適合。" },
  { id: 102, title: "棉質日常長褲", style: "casual", type: "Pants", fabric: "cotton", featured: false, date: "2026-11-02",
    desc: "鬆緊腰頭加上微錐形褲管，好穿好動，是最常穿的一件。" },
  { id: 103, title: "輕便亞麻套裝", style: "casual", type: "Set-up", fabric: "linen", featured: false, date: "2026-10-15",
    desc: "短袖上衣搭配同色寬褲，夏天一套就能出門。" },
  { id: 104, title: "雙排扣西裝外套", style: "formal", type: "Jacket", fabric: "wool", featured: true, date: "2026-12-16",
    desc: "經典雙排扣與收腰線條，羊毛布料挺而不硬，適合正式場合。" },
  { id: 105, title: "羊毛長版大衣", style: "formal", type: "Coat", fabric: "wool", featured: false, date: "2026-11-20",
    desc: "及膝長度與寬翻領設計，冬天保暖又能撐起整體造型。" },
  { id: 106, title: "絲質正式襯衫", style: "formal", type: "Shirt", fabric: "silk", featured: false, date: "2026-09-28",
    desc: "絲綢的自然光澤與滑順手感，搭配西裝或單穿都有質感。" },
  { id: 107, title: "不對稱剪裁外套", style: "avant", type: "Jacket", fabric: "wool", featured: true, date: "2026-12-12",
    desc: "左右不同長度的前襟與立領，讓簡單的黑色外套多了張力。" },
  { id: 108, title: "解構拼接大衣", style: "avant", type: "Coat", fabric: "polyester", featured: false, date: "2026-10-30",
    desc: "將不同版片重新拼接，外露縫線成為設計的一部分。" },
  { id: 109, title: "立體摺線長褲", style: "avant", type: "Pants", fabric: "polyester", featured: false, date: "2026-09-12",
    desc: "褲管加入立體摺線，走路時會產生特別的線條變化。" },
  { id: 110, title: "寬版牛仔外套", style: "street", type: "Jacket", fabric: "denim", featured: true, date: "2026-12-05",
    desc: "加大版型與厚實牛仔布，內搭帽 T 也不顯臃腫。" },
  { id: 111, title: "工裝口袋長褲", style: "street", type: "Pants", fabric: "denim", featured: false, date: "2026-11-11",
    desc: "兩側立體口袋與寬直筒褲管，耐磨又實用。" },
  { id: 112, title: "Oversize T 恤", style: "street", type: "T-Shirt", fabric: "cotton", featured: false, date: "2026-10-08",
    desc: "加長衣身與落肩袖，厚磅棉質不易變形。" },
  { id: 113, title: "無領極簡襯衫", style: "minimal", type: "Shirt", fabric: "cotton", featured: true, date: "2026-11-28",
    desc: "拿掉領子與口袋，只留下乾淨俐落的線條。" },
  { id: 114, title: "直筒寬褲", style: "minimal", type: "Pants", fabric: "linen", featured: false, date: "2026-10-21",
    desc: "高腰直筒版型，搭配任何上衣都不出錯。" },
  { id: 115, title: "中性色套裝", style: "minimal", type: "Set-up", fabric: "wool", featured: false, date: "2026-09-05",
    desc: "燕麥色外套與長褲的組合，低調卻很有存在感。" },
  { id: 116, title: "交領和風上衣", style: "japanese", type: "Shirt", fabric: "linen", featured: true, date: "2026-12-01",
    desc: "以和服交領為靈感，側邊綁帶可調整鬆緊。" },
  { id: 117, title: "寬袖羽織外套", style: "japanese", type: "Coat", fabric: "cotton", featured: false, date: "2026-11-15",
    desc: "寬大的袖口與直線剪裁，輕鬆披上就有氣氛。" },
  { id: 118, title: "絲質和風套裝", style: "japanese", type: "Set-up", fabric: "silk", featured: false, date: "2026-10-02",
    desc: "絲綢上衣搭配寬褲，適合需要稍微正式的場合。" }
];

// 商品評論：分數 1～5
const PRODUCT_REVIEWS = {
  101: [
    { member: "User07", score: 5, date: "2026-12-20", comment: "亞麻很透氣，寬版穿起來很放鬆，週末幾乎都穿它。" },
    { member: "User12", score: 4, date: "2026-12-14", comment: "版型很喜歡，只是亞麻容易皺，要記得燙。" }
  ],
  102: [
    { member: "User03", score: 5, date: "2026-11-20", comment: "鬆緊腰很舒服，久坐也不會勒。" },
    { member: "User09", score: 4, date: "2026-11-12", comment: "褲長剛好，顏色比照片再深一點點。" },
    { member: "User15", score: 4, date: "2026-11-05", comment: "日常款，洗了幾次都沒變形。" }
  ],
  103: [
    { member: "User05", score: 4, date: "2026-10-28", comment: "夏天穿很涼，一套出門省得搭配。" }
  ],
  104: [
    { member: "User02", score: 5, date: "2026-12-22", comment: "面試穿這件，肩線剛好，整個人很有精神。" },
    { member: "User11", score: 5, date: "2026-12-18", comment: "羊毛質感很好，收腰的設計很顯瘦。" },
    { member: "User08", score: 4, date: "2026-12-17", comment: "很好看，扣子如果能選顏色會更好。" }
  ],
  105: [
    { member: "User06", score: 5, date: "2026-12-02", comment: "非常保暖，長度剛好到膝蓋。" },
    { member: "User14", score: 3, date: "2026-11-26", comment: "有點重，但做工很扎實。" }
  ],
  106: [
    { member: "User10", score: 4, date: "2026-10-10", comment: "光澤很漂亮，不過要手洗比較麻煩。" },
    { member: "User04", score: 5, date: "2026-10-03", comment: "穿去婚宴被問在哪裡買的。" }
  ],
  107: [
    { member: "User01", score: 5, date: "2026-12-20", comment: "不對稱的設計很特別，比想像中好搭。" },
    { member: "User13", score: 4, date: "2026-12-15", comment: "立領很挺，袖口可以再寬一點。" }
  ],
  108: [
    { member: "User16", score: 4, date: "2026-11-08", comment: "拼接的細節很有趣，朋友都說很像設計師品牌。" },
    { member: "User07", score: 3, date: "2026-11-02", comment: "很有個性，但比較挑場合。" }
  ],
  109: [
    { member: "User09", score: 4, date: "2026-09-25", comment: "摺線走起來很好看，布料也不容易皺。" }
  ],
  110: [
    { member: "User12", score: 5, date: "2026-12-19", comment: "牛仔布很厚實，寬版剛好可以內搭帽 T。" },
    { member: "User03", score: 5, date: "2026-12-12", comment: "顏色很正，越穿越有味道。" },
    { member: "User15", score: 4, date: "2026-12-08", comment: "有點重，冬天穿剛好。" }
  ],
  111: [
    { member: "User05", score: 4, date: "2026-11-21", comment: "口袋很實用，手機放進去也不會垂。" },
    { member: "User11", score: 5, date: "2026-11-15", comment: "褲管寬度剛好，搭球鞋很好看。" }
  ],
  112: [
    { member: "User08", score: 4, date: "2026-10-20", comment: "厚磅棉很舒服，領口不會鬆。" },
    { member: "User02", score: 3, date: "2026-10-12", comment: "比預期再長一點，下次會改短。" }
  ],
  113: [
    { member: "User06", score: 5, date: "2026-12-06", comment: "沒有領子反而很好搭，上班穿也可以。" },
    { member: "User14", score: 4, date: "2026-12-01", comment: "很乾淨的設計，棉質摸起來很軟。" }
  ],
  114: [
    { member: "User10", score: 5, date: "2026-10-30", comment: "高腰很顯腿長，亞麻夏天很涼。" }
  ],
  115: [
    { member: "User04", score: 5, date: "2026-09-20", comment: "燕麥色很耐看，上下分開穿也可以。" },
    { member: "User16", score: 4, date: "2026-09-12", comment: "質感很好，價格稍微高了一點。" }
  ],
  116: [
    { member: "User01", score: 5, date: "2026-12-10", comment: "側邊綁帶可以調整，穿起來很有和風的感覺。" },
    { member: "User13", score: 4, date: "2026-12-05", comment: "很喜歡交領，但第一次綁要研究一下。" }
  ],
  117: [
    { member: "User09", score: 4, date: "2026-11-25", comment: "寬袖很有氣氛，隨手一披就很好看。" },
    { member: "User05", score: 5, date: "2026-11-19", comment: "棉質很輕，春秋穿剛好。" }
  ],
  118: [
    { member: "User12", score: 5, date: "2026-10-15", comment: "絲質很滑順，參加茶會穿剛剛好。" }
  ]
};

// 依編號找商品
function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

// 商品評論摘要：平均分數（小數一位）與評論數
function reviewSummary(id) {
  const list = PRODUCT_REVIEWS[id] || [];
  if (list.length === 0) return { avg: 0, count: 0 };
  const total = list.reduce(function (sum, r) { return sum + r.score; }, 0);
  return { avg: Math.round(total / list.length * 10) / 10, count: list.length };
}

// 星等文字，例如 4.3 → ★★★★☆
function starText(score) {
  const full = Math.max(0, Math.round(score - 0.01));   // 4.5 → 4 顆、4.7 → 5 顆
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}
