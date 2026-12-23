// 製作案例（gallery.html）　負責人：陳
// 風格代號來自 mock-data.js 的 STYLES；案例為設計示例，圖片授權與素材待甲班確認

const STYLE_INFO = {
  casual:   { desc: "寬鬆舒適、好搭配，日常穿也不費力。", fit: "重視舒適、喜歡輕鬆穿搭的人", color: "#b9a88c" },
  formal:   { desc: "俐落剪裁與挺版線條，展現專業感。", fit: "上班族、需要出席正式場合的人", color: "#2b2d33" },
  avant:    { desc: "不對稱、解構與誇張比例，打破常規。", fit: "想表達個性、勇於嘗試的人", color: "#5a4e63" },
  street:   { desc: "寬版、層次與運動元素，態度鮮明。", fit: "喜歡潮流文化與街頭穿搭的人", color: "#3f5168" },
  minimal:  { desc: "少即是多，用乾淨線條與中性色呈現質感。", fit: "喜歡簡單耐看、不追流行的人", color: "#cfcac1" },
  japanese: { desc: "寬袖、交領與自然材質，帶有和服的靈感。", fit: "喜歡東方元素與沉靜氛圍的人", color: "#7b6a58" }
};

// 設計示例資料：featured 精選；date 用來排序最新作品
const CASES = [
  { title: "週末寬版襯衫", style: "casual", type: "Shirt", fabric: "linen", featured: true, date: "2026-12-10" },
  { title: "棉質日常長褲", style: "casual", type: "Pants", fabric: "cotton", featured: false, date: "2026-11-02" },
  { title: "輕便亞麻套裝", style: "casual", type: "Set-up", fabric: "linen", featured: false, date: "2026-10-15" },
  { title: "雙排扣西裝外套", style: "formal", type: "Jacket", fabric: "wool", featured: true, date: "2026-12-16" },
  { title: "羊毛長版大衣", style: "formal", type: "Coat", fabric: "wool", featured: false, date: "2026-11-20" },
  { title: "絲質正式襯衫", style: "formal", type: "Shirt", fabric: "silk", featured: false, date: "2026-09-28" },
  { title: "不對稱剪裁外套", style: "avant", type: "Jacket", fabric: "wool", featured: true, date: "2026-12-12" },
  { title: "解構拼接大衣", style: "avant", type: "Coat", fabric: "polyester", featured: false, date: "2026-10-30" },
  { title: "立體摺線長褲", style: "avant", type: "Pants", fabric: "polyester", featured: false, date: "2026-09-12" },
  { title: "寬版牛仔外套", style: "street", type: "Jacket", fabric: "denim", featured: true, date: "2026-12-05" },
  { title: "工裝口袋長褲", style: "street", type: "Pants", fabric: "denim", featured: false, date: "2026-11-11" },
  { title: "Oversize T 恤", style: "street", type: "T-Shirt", fabric: "cotton", featured: false, date: "2026-10-08" },
  { title: "無領極簡襯衫", style: "minimal", type: "Shirt", fabric: "cotton", featured: true, date: "2026-11-28" },
  { title: "直筒寬褲", style: "minimal", type: "Pants", fabric: "linen", featured: false, date: "2026-10-21" },
  { title: "中性色套裝", style: "minimal", type: "Set-up", fabric: "wool", featured: false, date: "2026-09-05" },
  { title: "交領和風上衣", style: "japanese", type: "Shirt", fabric: "linen", featured: true, date: "2026-12-01" },
  { title: "寬袖羽織外套", style: "japanese", type: "Coat", fabric: "cotton", featured: false, date: "2026-11-15" },
  { title: "絲質和風套裝", style: "japanese", type: "Set-up", fabric: "silk", featured: false, date: "2026-10-02" }
];

const TYPES = ["T-Shirt", "Shirt", "Pants", "Jacket", "Coat", "Set-up"];
const LATEST_COUNT = 6;

const filters = { style: "all", type: "all", show: "all" };

function styleName(code) {
  return STYLES.find(function (s) { return s.code === code; }).name;
}

// 風格介紹卡片（點擊直接套用篩選）
function renderIntro() {
  document.getElementById("styleIntro").innerHTML = STYLES.map(function (s) {
    const info = STYLE_INFO[s.code];
    return '<button class="style-card" data-style="' + s.code + '" style="--c:' + info.color + '">' +
      "<h3>" + s.name + "</h3>" +
      "<p>" + info.desc + "</p>" +
      '<p class="fit">適合：' + info.fit + "</p>" +
      "</button>";
  }).join("");

  document.querySelectorAll(".style-card").forEach(function (card) {
    card.addEventListener("click", function () {
      setStyle(card.dataset.style);
      document.getElementById("styleFilter").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

// 篩選按鈕與選單
function renderFilters() {
  let html = '<button class="tab-btn" data-style="all">全部風格</button>';
  STYLES.forEach(function (s) {
    html += '<button class="tab-btn" data-style="' + s.code + '">' + s.name + "</button>";
  });
  document.getElementById("styleFilter").innerHTML = html;
  document.querySelectorAll("#styleFilter .tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setStyle(btn.dataset.style); });
  });

  const select = document.getElementById("typeFilter");
  select.innerHTML = '<option value="all">全部類型</option>' +
    TYPES.map(function (t) { return '<option value="' + t + '">' + t + "</option>"; }).join("");
  select.addEventListener("change", function () {
    filters.type = select.value;
    renderCases();
  });

  document.querySelectorAll("#showFilter .tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#showFilter .tab-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      filters.show = btn.dataset.show;
      renderCases();
    });
  });
}

// 切換風格，同步更新網址（方便分享與返回）
function setStyle(code) {
  filters.style = code;
  document.querySelectorAll("#styleFilter .tab-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.style === code);
  });
  const url = code === "all" ? "gallery.html" : "gallery.html?style=" + code;
  history.replaceState(null, "", url);
  renderCases();
}

function renderCases() {
  let list = CASES.filter(function (c) {
    return (filters.style === "all" || c.style === filters.style) &&
           (filters.type === "all" || c.type === filters.type) &&
           (filters.show !== "featured" || c.featured);
  });

  if (filters.show === "latest") {
    list = list.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, LATEST_COUNT);
  }

  document.getElementById("caseGrid").innerHTML = list.map(function (c) {
    const fabric = FABRICS.find(function (f) { return f.code === c.fabric; });
    return '<article class="case-card">' +
      '<div class="placeholder" style="background:linear-gradient(160deg,' + STYLE_INFO[c.style].color + "," + fabric.color + ')">' +
        '<span class="demo-tag">設計示例</span>' +
        (c.featured ? '<span class="featured-tag">精選</span>' : "") +
      "</div>" +
      '<div class="case-info">' +
        "<h3>" + c.title + "</h3>" +
        "<p>" + styleName(c.style) + "・" + c.type + "・" + fabric.name + "</p>" +
      "</div>" +
      "</article>";
  }).join("");

  document.getElementById("resultCount").textContent = "共 " + list.length + " 個案例";
  document.getElementById("emptyMsg").hidden = list.length > 0;
}

document.addEventListener("DOMContentLoaded", function () {
  renderIntro();
  renderFilters();

  // 首頁風格入口：gallery.html?style=street
  const fromUrl = new URLSearchParams(location.search).get("style");
  const valid = STYLES.some(function (s) { return s.code === fromUrl; });
  setStyle(valid ? fromUrl : "all");
});
