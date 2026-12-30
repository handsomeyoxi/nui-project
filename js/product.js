// 商品頁（product.html）　負責人：陳
// AI 輔助說明：評論排序、評分分布與新增評論的程式由 Claude 協助撰寫，經組員測試與調整。
// 資料來源：product-data.js 的 PRODUCTS、PRODUCT_REVIEWS，mock-data.js 的 FABRICS、STYLES

let product = null;
let myScore = 0;

function styleLabel(code) {
  return STYLES.find(function (s) { return s.code === code; }).name;
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// ---------- 商品資訊 ----------
function renderProduct() {
  const fabric = FABRICS.find(function (f) { return f.code === product.fabric; });
  const info = STYLE_INFO[product.style];
  const base = CLOTHING_PRICES[product.type];

  document.title = product.title + "｜NUI";
  document.getElementById("breadcrumb").innerHTML =
    '<a href="gallery.html">製作案例</a> / <a href="gallery.html?style=' + product.style + '">' +
    styleLabel(product.style) + "</a> / " + product.title;

  document.getElementById("productPhoto").innerHTML =
    '<div class="placeholder fabric-photo" style="background:' + info.color + '">' +
      '<img src="' + info.photo + '" alt="' + product.title + '" onerror="this.remove()">' +
      '<span class="demo-tag">設計示例</span>' +
    "</div>";

  document.getElementById("productStyle").textContent = styleLabel(product.style) + "風格・" + product.type;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productPrice").innerHTML = formatPrice(base + fabric.extra) + " <small>起（預估）</small>";
  document.getElementById("productDesc").textContent = product.desc;

  document.getElementById("productSpec").innerHTML =
    "<div><dt>服裝類型</dt><dd>" + product.type + "</dd></div>" +
    '<div><dt>使用布料</dt><dd><a href="materials.html#' + fabric.code + '">' + fabric.name + "（" + fabric.en + "）</a></dd></div>" +
    "<div><dt>基本價格</dt><dd>" + formatPrice(base) + "</dd></div>" +
    "<div><dt>布料加價</dt><dd>" + (fabric.extra === 0 ? "免加價" : "+" + formatPrice(fabric.extra)) + "</dd></div>";

  document.getElementById("customizeBtn").href = "customize.html?type=" + product.type + "&fabric=" + fabric.code;
  document.getElementById("fabricBtn").href = "materials.html#" + fabric.code;
}

// ---------- 評論 ----------
function renderReviews() {
  const list = PRODUCT_REVIEWS[product.id] || [];
  const sum = reviewSummary(product.id);

  document.getElementById("ratingLink").innerHTML =
    '<span class="stars">' + starText(sum.avg) + "</span> " + sum.avg.toFixed(1) + "（" + sum.count + " 則評論）";
  document.getElementById("avgScore").textContent = sum.count ? sum.avg.toFixed(1) : "—";
  document.getElementById("avgStars").textContent = starText(sum.avg);
  document.getElementById("reviewCount").textContent = sum.count + " 則評論";

  // 5～1 分的分布長條
  let bars = "";
  for (let s = 5; s >= 1; s--) {
    const n = list.filter(function (r) { return r.score === s; }).length;
    const pct = sum.count ? Math.round(n / sum.count * 100) : 0;
    bars += '<div class="bar-row"><span>' + s + ' 星</span><div class="bar"><i style="width:' + pct + '%"></i></div><span>' + n + "</span></div>";
  }
  document.getElementById("scoreBars").innerHTML = bars;

  // 排序
  const sort = document.getElementById("sortSelect").value;
  const sorted = list.slice().sort(function (a, b) {
    if (sort === "high") return b.score - a.score || b.date.localeCompare(a.date);
    if (sort === "low") return a.score - b.score || b.date.localeCompare(a.date);
    return b.date.localeCompare(a.date);
  });

  document.getElementById("reviewList").innerHTML = sorted.map(function (r) {
    return '<li class="review-item">' +
      '<div class="review-head"><span class="stars">' + starText(r.score) + "</span>" +
      "<strong>" + escapeHTML(r.member) + "</strong><time>" + r.date + "</time></div>" +
      "<p>" + escapeHTML(r.comment) + "</p></li>";
  }).join("");
  document.getElementById("noReview").hidden = list.length > 0;
}

// 星星評分輸入
function setMyScore(score) {
  myScore = score;
  document.querySelectorAll("#starInput button").forEach(function (b) {
    b.classList.toggle("on", Number(b.dataset.score) <= score);
    b.setAttribute("aria-pressed", String(Number(b.dataset.score) === score));
  });
  const words = ["請選擇分數", "不滿意", "普通偏差", "普通", "滿意", "非常滿意"];
  document.getElementById("starHint").textContent = score ? score + " 分・" + words[score] : words[0];
}

function submitReview(e) {
  e.preventDefault();
  const comment = document.getElementById("reviewComment").value.trim();
  const error = document.getElementById("reviewError");

  if (!myScore) { error.textContent = "請先選擇 1～5 顆星"; return; }
  if (comment.length < 5) { error.textContent = "心得至少 5 個字"; return; }
  error.textContent = "";

  // 乙班：這裡改為送出到後端（商品編號、會員、分數、留言），成功後再更新畫面
  const today = new Date();
  const date = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
  if (!PRODUCT_REVIEWS[product.id]) PRODUCT_REVIEWS[product.id] = [];
  PRODUCT_REVIEWS[product.id].push({ member: "我（預覽）", score: myScore, date: date, comment: comment });

  document.getElementById("reviewComment").value = "";
  setMyScore(0);
  document.getElementById("sortSelect").value = "new";
  renderReviews();
  showToast("已新增評論（預覽）");
}

// ---------- 相關商品 ----------
function renderRelated() {
  const items = PRODUCTS.filter(function (p) { return p.style === product.style && p.id !== product.id; });
  document.getElementById("related").innerHTML = items.map(function (p) {
    const info = STYLE_INFO[p.style];
    const rv = reviewSummary(p.id);
    return '<a class="related-card" href="product.html?id=' + p.id + '">' +
      '<div class="placeholder fabric-photo" style="background:' + info.color + '"><img src="' + info.photo + '" alt="' + p.title + '" loading="lazy" onerror="this.remove()"></div>' +
      "<h3>" + p.title + "</h3>" +
      '<p><span class="stars">' + starText(rv.avg) + "</span> " + rv.avg.toFixed(1) + "</p></a>";
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  const id = new URLSearchParams(location.search).get("id");
  product = findProduct(id) || PRODUCTS[0];

  renderProduct();
  renderReviews();
  renderRelated();

  document.getElementById("sortSelect").addEventListener("change", renderReviews);
  document.getElementById("reviewForm").addEventListener("submit", submitReview);
  document.querySelectorAll("#starInput button").forEach(function (b) {
    b.addEventListener("click", function () { setMyScore(Number(b.dataset.score)); });
  });
});
