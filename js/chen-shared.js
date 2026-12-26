// 陳負責頁面的共用小工具：手機版選單、提示訊息、金額格式

// 手機版導覽列開關
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }
});

// 顯示提示訊息（type 傳 "error" 會顯示紅色）
function showToast(message, type) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.toggle("error", type === "error");
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2400);
}

// 2400 → "NT$2,400"
function formatPrice(n) {
  return "NT$" + Number(n).toLocaleString("en-US");
}

// 布料照片：images/fabrics/代號.jpg（例如 wool.jpg）
// 照片還沒放進去時，會顯示布料代表色當作佔位
function fabricPhoto(f, extraClass, inner) {
  return '<div class="placeholder fabric-photo ' + (extraClass || "") + '" style="background:' + f.color + '">' +
    '<img src="images/fabrics/' + f.code + '.jpg" alt="' + f.name + '布料" loading="lazy" onerror="this.remove()">' +
    (inner || "") + "</div>";
}
