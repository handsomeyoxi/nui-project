// 客戶支援中心（support.html）　負責人：陳

// 服裝基本價格（與 customize.html 一致）
const BASE_PRICES = [
  { type: "T-Shirt", price: 500 },
  { type: "Shirt", price: 800 },
  { type: "Pants", price: 1000 },
  { type: "Jacket", price: 1800 },
  { type: "Coat", price: 2500 },
  { type: "Set-up", price: 3000 }
];

const FABRIC_TIPS = {
  cotton: "四季皆宜，適合 T-Shirt、襯衫等日常服裝。",
  linen: "透氣散熱，夏天首選。",
  wool: "保暖有垂墜感，適合外套、大衣。",
  silk: "光澤柔滑，適合正式上衣。",
  polyester: "抗皺好整理，適合常穿的服裝。",
  denim: "厚實耐磨，適合休閒外套與長褲。"
};

const FAQS = [
  { q: "可以一次委託好幾件衣服嗎？", a: "目前每筆委託只限一個設計。想做整體穿搭，可以關注即將推出的 Premium 服務。" },
  { q: "提交委託後就會開始製作嗎？", a: "不會。提交後狀態是「已接收委託」，設計確認完成後才會正式製作。" },
  { q: "我不會畫圖，可以委託嗎？", a: "可以。上傳喜歡的參考照片或 AI 生成的設計圖，再用文字補充想法即可。" },
  { q: "可以指定顏色嗎？", a: "顏色、版型、花紋請透過參考圖和「其他需求」欄位說明。" },
  { q: "不知道自己的尺寸怎麼辦？", a: "可以選擇 S／M／L／XL 標準尺寸，或參考上方的尺寸測量說明。" },
  { q: "怎麼查詢委託進度？", a: "登入後到會員中心，即可查看每筆委託目前的製作階段。" },
  { q: "有哪些付款方式？", a: "可以選擇貨到付款、信用卡支付或超商付款。目前為模擬結帳，不會實際扣款。" },
  { q: "預估金額會變動嗎？", a: "預估金額為服裝基本價格加上布料追加費用，實際金額以設計確認後為準。" }
];

function renderTables() {
  document.getElementById("basePriceTable").innerHTML = BASE_PRICES.map(function (p) {
    return "<tr><td>" + p.type + "</td><td>" + formatPrice(p.price) + " 起</td></tr>";
  }).join("");

  document.getElementById("fabricPriceTable").innerHTML = FABRICS.map(function (f) {
    return "<tr><td>" + f.name + "（" + f.en + "）</td><td>" + (f.extra === 0 ? "免加價" : "+" + formatPrice(f.extra)) + "</td></tr>";
  }).join("");

  document.getElementById("fabricTips").innerHTML = FABRICS.map(function (f) {
    return '<li><a href="materials.html#' + f.code + '" class="text-link">' + f.name + "</a>：" + FABRIC_TIPS[f.code] + "</li>";
  }).join("");
}

// FAQ：點問題展開／收合，一次只開一題
function renderFaq(keyword) {
  const kw = (keyword || "").trim();
  const list = FAQS.filter(function (f) {
    return kw === "" || f.q.includes(kw) || f.a.includes(kw);
  });

  document.getElementById("faqList").innerHTML = list.map(function (f) {
    return '<div class="faq-item">' +
      '<button class="faq-q" aria-expanded="false">' + f.q + '<span class="icon">＋</span></button>' +
      '<div class="faq-a"><p>' + f.a + "</p></div>" +
      "</div>";
  }).join("");
  document.getElementById("faqEmpty").hidden = list.length > 0;

  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("open");
        i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// 捲動時標示左側目錄目前所在的區塊
function setupScrollSpy() {
  const links = document.querySelectorAll("#supportNav a");
  const sections = document.querySelectorAll(".support-section");

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach(function (s) { observer.observe(s); });
}

document.addEventListener("DOMContentLoaded", function () {
  renderTables();
  renderFaq("");
  setupScrollSpy();

  // 上方搜尋框：輸入時篩選 FAQ 並捲到 FAQ 區
  const search = document.getElementById("faqSearch");
  search.addEventListener("input", function () {
    renderFaq(search.value);
  });
  search.addEventListener("keydown", function (e) {
    if (e.key === "Enter") document.getElementById("faq").scrollIntoView({ behavior: "smooth" });
  });
});
