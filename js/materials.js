// 布料介紹（materials.html）　負責人：陳
// 名稱、加價、代號來自 mock-data.js 的 FABRICS；介紹文字放在這裡

// 特性分數 1～5：保暖性、透氣性、柔軟度、耐用性
const FABRIC_INFO = {
  cotton: {
    cat: "natural", catName: "Natural Fiber 天然纖維",
    tagline: "柔軟、透氣、舒適。",
    desc: "棉是最常見的天然纖維，觸感柔軟、吸濕透氣，貼身穿著也不悶熱，適合日常且需要頻繁清洗的服裝。",
    scores: [2, 5, 4, 3],
    garments: ["T-Shirt", "Shirt", "Pants"]
  },
  linen: {
    cat: "natural", catName: "Natural Fiber 天然纖維",
    tagline: "清爽、自然、輕盈。",
    desc: "亞麻纖維粗獷有質感，散熱快、乾得快，自然的皺褶帶出隨性氛圍，很適合夏季服裝與休閒套裝。",
    scores: [1, 5, 3, 4],
    garments: ["Shirt", "Pants", "Set-up"]
  },
  wool: {
    cat: "natural", catName: "Natural Fiber 天然纖維",
    tagline: "自然的溫暖，細膩的質感。",
    desc: "羊毛具有良好的保暖性與彈性，不易起皺，垂墜感佳，適合製作具有質感的外套、大衣及套裝。",
    scores: [5, 3, 4, 4],
    garments: ["Jacket", "Coat", "Set-up"]
  },
  silk: {
    cat: "natural", catName: "Natural Fiber 天然纖維",
    tagline: "光澤、柔滑、優雅。",
    desc: "絲綢帶有天然光澤，觸感滑順輕盈，穿起來貼合身形，適合正式場合或需要高級感的上衣與洋裝。",
    scores: [3, 4, 5, 2],
    garments: ["Shirt", "Dress", "Set-up"]
  },
  polyester: {
    cat: "synthetic", catName: "Synthetic Fiber 合成纖維",
    tagline: "耐用、挺括、好照顧。",
    desc: "聚酯纖維強韌不易變形、抗皺好整理，顏色保持度高，價格親民，適合需要挺版或常穿的服裝。",
    scores: [3, 2, 3, 5],
    garments: ["Jacket", "Pants", "Coat"]
  },
  denim: {
    cat: "woven", catName: "Twill Weave 斜紋織法",
    tagline: "耐磨、經典、有個性。",
    desc: "牛仔布以棉線斜紋織成，厚實耐磨，越穿越有自己的痕跡，是休閒與街頭風格的經典選擇。",
    scores: [3, 3, 2, 5],
    garments: ["Jacket", "Pants", "Shirt"]
  }
};

const SCORE_NAMES = ["保暖性", "透氣性", "柔軟度", "耐用性"];
let selected = "wool";

// 布料一覽卡片
function renderGrid(cat) {
  const list = FABRICS.filter(function (f) {
    return cat === "all" || FABRIC_INFO[f.code].cat === cat;
  });

  document.getElementById("materialGrid").innerHTML = list.map(function (f) {
    return '<a href="#' + f.code + '" class="material-card' + (f.code === selected ? " selected" : "") + '">' +
      fabricPhoto(f) +
      "<h3>" + f.en + "</h3>" +
      "<p>" + f.name + "｜" + FABRIC_INFO[f.code].tagline.replace(/。$/, "") + "</p>" +
      "</a>";
  }).join("");
}

// 布料詳細區塊
function renderDetail(code) {
  const f = FABRICS.find(function (x) { return x.code === code; });
  const info = FABRIC_INFO[code];
  const index = FABRICS.indexOf(f) + 1;

  const bars = info.scores.map(function (score, i) {
    let segs = "";
    for (let n = 1; n <= 5; n++) {
      segs += '<span class="' + (n <= score ? "on" : "") + '"></span>';
    }
    return '<div class="score-row"><span>' + SCORE_NAMES[i] + '</span><div class="score-bar" aria-label="' + score + ' / 5">' + segs + "</div></div>";
  }).join("");

  const garments = info.garments.map(function (g) {
    const img = "images/garments/" + code + "-" + g.toLowerCase() + ".jpg";
    return '<div class="garment"><div class="placeholder" style="background:' + f.color + " url(" + img + ') center / cover no-repeat"><span class="demo-tag">設計示例</span></div><p>' + g + "</p></div>";
  }).join("");

  document.getElementById("materialDetail").innerHTML =
    '<div class="detail-card">' +
      fabricPhoto(f, "detail-image") +
      '<div class="detail-text">' +
        '<p class="eyebrow">0' + index + " — " + info.catName + "</p>" +
        "<h2>" + f.en + ". " + f.name + "。</h2>" +
        '<p class="tagline">' + info.tagline + "</p>" +
        "<p>" + info.desc + "</p>" +
        '<p class="extra">追加費用：' + (f.extra === 0 ? "免加價" : "+" + formatPrice(f.extra)) + "</p>" +
      "</div>" +
    "</div>" +
    '<div class="detail-lower">' +
      '<div><h3>布料特性</h3>' + bars + "</div>" +
      '<div><h3>推薦服裝類型</h3><div class="garment-list">' + garments + "</div></div>" +
    "</div>" +
    '<a href="customize.html?fabric=' + f.code + '" class="btn cta">用' + f.name + "開始客製化設計 →</a>";
}

// 依網址 #代號 選擇布料
function selectFromHash() {
  const code = location.hash.replace("#", "");
  if (FABRIC_INFO[code]) {
    selected = code;
    renderGrid(document.querySelector("#categoryTabs .active").dataset.cat);
    renderDetail(code);
    document.getElementById("materialDetail").scrollIntoView({ behavior: "smooth" });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#categoryTabs .tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#categoryTabs .tab-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderGrid(btn.dataset.cat);
    });
  });

  renderGrid("all");
  renderDetail(selected);
  if (location.hash) selectFromHash();
  window.addEventListener("hashchange", selectFromHash);
});
