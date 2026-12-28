// 委託提交完成（complete.html）專用程式　負責人：大山
// 編號至少顯示五位數，例如 1 顯示為 #00001。
const orderNumber = document.querySelector("#orderNumber data");
orderNumber.textContent = "#" + orderNumber.value.padStart(5, "0");

// 獨立預覽連到小組首頁。合併至專案後改為 false，使用 HTML 裡的 index.html。
const previewOnly = true;
if (previewOnly) {
    const homepage = "https://yasuiiiii64-debug.github.io/NUI/index.html";
    document.querySelector(".logo").href = homepage;
    document.querySelector(".home").href = homepage;
}
