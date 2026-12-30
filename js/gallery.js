// 製作案例（gallery.html）　負責人：陳
// 風格代號來自 mock-data.js 的 STYLES；商品資料來自 product-data.js
// AI 輔助說明：篩選與卡片產生的程式由 Claude 協助撰寫，經組員測試與調整。

// 風格介紹 STYLE_INFO、商品 PRODUCTS、評論 PRODUCT_REVIEWS 放在 js/product-data.js（product.html 共用）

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
  let list = PRODUCTS.filter(function (c) {
    return (filters.style === "all" || c.style === filters.style) &&
           (filters.type === "all" || c.type === filters.type) &&
           (filters.show !== "featured" || c.featured);
  });

  if (filters.show === "latest") {
    list = list.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, LATEST_COUNT);
  }

  document.getElementById("caseGrid").innerHTML = list.map(function (c) {
    const fabric = FABRICS.find(function (f) { return f.code === c.fabric; });
    const info = STYLE_INFO[c.style];
    const rv = reviewSummary(c.id);
    return '<a class="case-card" href="product.html?id=' + c.id + '">' +
      '<div class="placeholder fabric-photo" style="background:linear-gradient(160deg,' + info.color + "," + fabric.color + ')">' +
        '<img src="' + info.photo + '" alt="' + c.title + '" loading="lazy" onerror="this.remove()">' +
        '<span class="demo-tag">設計示例</span>' +
        (c.featured ? '<span class="featured-tag">精選</span>' : "") +
      "</div>" +
      '<div class="case-info">' +
        "<h3>" + c.title + "</h3>" +
        "<p>" + styleName(c.style) + "・" + c.type + "・" + fabric.name + "</p>" +
        '<p class="case-rating"><span class="stars">' + starText(rv.avg) + "</span> " + rv.avg.toFixed(1) + "（" + rv.count + " 則評論）</p>" +
        '<p class="case-price">' + formatPrice(CLOTHING_PRICES[c.type] + fabric.extra) + " 起</p>" +
      "</div>" +
      "</a>";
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
