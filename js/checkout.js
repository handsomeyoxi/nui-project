// 配送及付款方式（checkout.html）專用程式　負責人：大山
// 課堂展示只在瀏覽器內執行。完成 JSP 串接、確認欄位後，才切換至正式流程。
const previewOnly = true;
const checkout = document.querySelector("#checkout");
const methods = document.querySelectorAll('input[name="payment"]');
const credit = document.querySelector("#credit");
const shop = document.querySelector("#shop");
const note = document.querySelector("#paymentNote");
const cardFields = document.querySelector("#cardFields");
const cardNumber = document.querySelector("#cardNumber");
const cardCode = document.querySelector("#cardCode");
const phone = document.querySelector("#phone");
const email = document.querySelector("#email");
const submitButton = document.querySelector("#placeOrder");

function clearCard() {
    cardNumber.value = "";
    cardCode.value = "";
}

// 只有信用卡支付需要展開並驗證兩個測試欄位。
function changePayment() {
    cardFields.hidden = !credit.checked;
    cardFields.disabled = !credit.checked;
    note.hidden = credit.checked;

    if (!credit.checked) {
        clearCard();
        note.querySelector("p").textContent = shop.checked ? "超商繳費" : "取件時付款";
        note.querySelector("span").textContent = shop.checked
            ? "委託確認後，請依繳費通知至超商付款。"
            : "請在收件時以現金支付商品款項。";
    }
}

methods.forEach(function (method) {
    method.addEventListener("change", changePayment);
});
document.querySelector("#fillTest").addEventListener("click", function () {
    cardNumber.value = "0000 0000 0000 0000";
    cardCode.value = "000";
});

// 展示只使用 0，避免保留真實的卡片資料。
cardNumber.addEventListener("input", function () {
    const digits = cardNumber.value.replace(/[^0]/g, "").slice(0, 16);
    cardNumber.value = digits.replace(/(.{4})(?=.)/g, "$1 ");
});
cardCode.addEventListener("input", function () {
    cardCode.value = cardCode.value.replace(/[^0]/g, "").slice(0, 3);
});

function checkContact() {
    const missing = !phone.value.trim() && !email.value.trim();
    phone.setCustomValidity(missing ? "請填寫手機號碼或電子郵件，擇一即可。" : "");
}
phone.addEventListener("input", checkContact);
email.addEventListener("input", checkContact);

function showNotice(title, message) {
    document.querySelector("#noticeTitle").textContent = title;
    document.querySelector("#noticeText").textContent = message;
    document.querySelector("#notice").showModal();
}

if (previewOnly) {
    document.querySelectorAll(".logo, .home").forEach(function (link) {
        link.href = "https://yasuiiiii64-debug.github.io/NUI/index.html";
    });
    document.querySelector("#back").addEventListener("click", function (event) {
        event.preventDefault();
        showNotice("委託內容確認", "不對稱立領夾克，黑色羊毛，自訂尺寸，共 1 件，NT$2,400。此為單頁預覽，整合後會返回購物車。");
    });
} else {
    document.querySelector("#orderHint").textContent = "送出後將由設計師確認委託內容。";
}

checkout.addEventListener("submit", function (event) {
    checkContact();
    if (!checkout.reportValidity()) {
        event.preventDefault();
        return;
    }

    clearCard();
    if (previewOnly) {
        event.preventDefault();
        const payment = checkout.elements.payment.value;
        showNotice("模擬下單完成", "已選擇" + payment + "，總金額 NT$2,400。本次未送出個人資料、建立訂單或扣款。");
        checkout.reset();
        changePayment();
    } else {
        submitButton.disabled = true;
    }
});

// 從其他網頁返回時，依瀏覽器還原的單選狀態更新畫面。
window.addEventListener("pageshow", function () {
    clearCard();
    changePayment();
    checkContact();
    submitButton.disabled = false;
});
window.addEventListener("pagehide", clearCard);
changePayment();
checkContact();
submitButton.disabled = false;
