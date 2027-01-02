// 委託提交完成（complete.html）專用程式　負責人：大山
// 編號至少顯示五位數，例如 1 顯示為 #00001。
function showComplete() {
    const state = cartDemo.read();
    const receipt = state.receipt;

    if (!receipt || !receipt.item) {
        location.replace("cart.html");
        return;
    }

    const item = receipt.item;
    const info = cartDemo.info(item);

    // 訂單編號
    const orderNumber = document.querySelector("#orderNumber data");

    orderNumber.value = receipt.orderNumber;
    orderNumber.textContent =
        "#" + String(receipt.orderNumber).padStart(5, "0");

    // 商品圖片
    const image = document.querySelector(".product img");

    if (item.image) {
        image.src = item.image;
        image.alt = info.clothing;
        image.hidden = false;
    } else {
        image.hidden = true;
    }

    // 商品名稱
    document.querySelector(".product strong").textContent =
        info.clothing;

    // 布料與尺寸
    document.querySelector(".product p").textContent =
        info.fabric + " / " + info.size;

    // 商品單價
    document.querySelector(".amounts div:first-child dd").textContent =
        info.total;

    // 商品總價
    document.querySelector(".amounts .total").textContent =
        info.total;

    // 返回首頁
    document.querySelectorAll(".logo, .home").forEach(link => {
        link.href = "index.html";
    });
}

function startComplete() {
    if (typeof cartDemo === "undefined") {
        setTimeout(startComplete, 50);
        return;
    }
    showComplete();
}
startComplete();
window.addEventListener("pageshow", startComplete);
