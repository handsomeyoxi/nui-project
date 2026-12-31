// 配送及付款方式（checkout.html）專用程式　負責人：大山
// 課堂展示只在瀏覽器內執行。完成 JSP 串接、確認欄位後，才切換至正式流程。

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

function showCheckout() {

    const state = cartDemo.read();
    const item = state.item;

    if (!item) {
        location.replace("cart.html");
        return;
    }

    const info = cartDemo.info(item);

    document.getElementById("product-image").src =
        item.image || "images/nui-jacket.png";

    document.getElementById("product-name").textContent =
        item.clothing ?? "Jacket";

    document.getElementById("product-subtitle").textContent =
        "Custom " + info.clothing;

    document.getElementById("product-description").textContent =
        info.fabric + " / " + info.size;

    document.getElementById("unit-price").textContent =
        info.total;

    document.getElementById("subtotal").textContent =
        info.total;

    document.getElementById("total").textContent =
        info.total;
}

if (previewOnly) {

    document.querySelectorAll(".logo, .home").forEach(link => {
        link.href = "index.html";
    });

    document.getElementById("back").href = "cart.html";

    showCheckout();

} else {

    document.getElementById("orderHint").textContent =
        "送出後將由設計師確認委託內容。";
}

checkout.addEventListener("submit", function (event) {

    if (previewOnly) {
        event.preventDefault();
    }

    checkContact();

    if (!checkout.reportValidity()) {
        event.preventDefault();
        return;
    }

    clearCard();

    if (previewOnly) {

        const state = cartDemo.read();

        if (!state.item) {
            location.replace("cart.html");
            return;
        }

        // 陳調整：把委託存進訂單暫存，管理員後台和會員中心才看得到（乙班：改成送到後端）
        let savedOrder = null;
        if (window.NUIOrders) {
            try {
                savedOrder = NUIOrders.add(state.item, {
                    receiver: checkout.elements.receiver.value.trim(),
                    address: checkout.elements.address.value.trim(),
                    payment: checkout.elements.payment.value
                }, window.NUIAuth ? NUIAuth.get() : null);
            } catch (error) {
                savedOrder = null;
            }
        }

        state.receipt = {
            item: state.item,
            payment: checkout.elements.payment.value,
            orderNumber: savedOrder ? savedOrder.id : Date.now()
        };

        state.item = null;

        if (!cartDemo.save(state)) {
            showNotice("儲存失敗", "請確認瀏覽器允許暫存資料");
            return;
        }

        location.href = "complete.html";

    } else {
        submitButton.disabled = true;
    }
});

window.addEventListener("pageshow", function () {

    clearCard();
    changePayment();
    checkContact();

    if (previewOnly) {
        showCheckout();
    }

    submitButton.disabled = false;
});

window.addEventListener("pagehide", clearCard);

changePayment();
checkContact();
submitButton.disabled = false;
