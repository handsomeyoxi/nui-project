// 會員中心及訂單查詢（account.html）專用程式　負責人：大山
// AI 輔助說明：ChatGPT 協助製作下列示範資料、訂單展開、分頁外框及評論互動。
// 本頁僅做前端預覽。合併到主站後，首頁連結可改回同層的 index.html。
(function startAccount() {                          
if (!window.NUIAuth || !window.NUIOrders) {         
    setTimeout(startAccount, 50);                   
    return;                                        
}                                                   

const standalone = false;
if (standalone) {
    const home = "https://yasuiiiii64-debug.github.io/NUI/index.html";
    document.querySelector(".logo").href = home;
    document.querySelector(".home").href = home;
}

// 每筆委託只包含一件服裝。第一筆沿用 checkout.html 和 complete.html 的資料。
const stages = ["已接收委託", "設計確認完成", "製作中", "已出貨", "已完成"];
const shortStages = ["接收", "確認", "製作", "出貨", "完成"];
const orders = [
    {
        id: 1, product: "不對稱立領夾克", fabric: "羊毛", style: "極簡風格",
        size: "自訂尺寸", date: "2026/12/28", unitPrice: 2400, quantity: 1, status: 1,
        photo: "images/nui-jacket.png", photoAlt: "黑色不對稱立領夾克"
    },
    {
        id: 2, product: "長袖亞麻襯衫", fabric: "亞麻", style: "休閒風格",
        size: "標準 M", date: "2026/12/03", unitPrice: 1100, quantity: 1, status: 5,
        review: { score: 85, comment: "亞麻很透氣，肩線剛好，袖長再短一點會更合適。" }
    },
    {
        id: 3, product: "直筒牛仔褲", fabric: "牛仔布", style: "街頭風格",
        size: "標準 L", date: "2026/11/17", unitPrice: 1200, quantity: 1, status: 5,
        review: { score: 90, comment: "褲管寬度剛好，搭球鞋時褲腳不會拖地。" }
    }
];
// 只有示範帳號（demo@nui.com）顯示上面的示範訂單；新註冊的會員從沒有紀錄開始。陳調整
// 乙班：改為查詢登入會員自己的委託
if (window.NUIAuth && NUIAuth.get() && !NUIAuth.get().demo) orders.length = 0;
// 陳調整：加上這位會員在結帳送出的委託（order-store.js），新的排最前面
if (window.NUIAuth && NUIAuth.get() && window.NUIOrders) orders.unshift(...NUIOrders.forMember(NUIAuth.get().email));


function orderNumber(order) {
    return "#" + String(order.id).padStart(5, "0");
}
function money(amount) {
    return "NT$" + amount.toLocaleString("en-US");
}

// 一、用手稿中的左側選單切換內容。網址可以直接指定 #history 或 #reviews。
const account = document.querySelector(".account");
const menu = document.querySelector(".menu");
const links = menu.querySelectorAll("a");
const panels = document.querySelectorAll(".panel");
let focusReview = null;

function switchPage() {
    const selected = Array.from(links).find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
        if (link === selected) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    }
    for (const panel of panels) {
        panel.hidden = "#" + panel.dataset.page !== selected.hash;
    }
    document.title = selected.textContent.trim() + " | NUI 會員中心";
    drawFrame();
    if (selected.hash === "#reviews" && focusReview) {
        document.getElementById(focusReview)?.focus();
    } else {
        window.scrollTo(0, 0);
    }
    focusReview = null;
}

// 沿用登入頁的圓角外框做法，轉角由相鄰的兩條邊決定。
function roundedPath(points, radius) {
    let path = "";
    for (let i = 0; i < points.length; i++) {
        const [x, y] = points[i];
        const before = points[(i + points.length - 1) % points.length];
        const after = points[(i + 1) % points.length];
        const startX = x + Math.sign(before[0] - x) * radius;
        const startY = y + Math.sign(before[1] - y) * radius;
        const endX = x + Math.sign(after[0] - x) * radius;
        const endY = y + Math.sign(after[1] - y) * radius;
        path += (i === 0 ? "M" : "L") + startX + " " + startY;
        path += "Q" + x + " " + y + " " + endX + " " + endY;
    }
    return path + "Z";
}

function drawFrame() {
    const box = account.getBoundingClientRect();
    const active = menu.querySelector("[aria-current]");
    const tab = active.getBoundingClientRect();
    const x = tab.left - box.left;
    const y = tab.top - box.top;
    const right = x + tab.width;
    const bottom = y + tab.height;
    const w = box.width;
    const h = box.height;
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    let corners;
    if (mobile) {
        corners = [[x, 0], [right, 0]];
        if (active !== links[2]) corners.push([right, bottom], [w, bottom]);
        corners.push([w, h], [0, h]);
        if (active !== links[0]) corners.push([0, bottom], [x, bottom]);
    } else {
        corners = [[0, y], [0, bottom], [right, bottom], [right, h], [w, h], [w, 0]];
        if (active !== links[0]) corners.push([right, 0], [right, y]);
    }
    document.querySelector(".frame path").setAttribute("d", roundedPath(corners, mobile ? 12 : 18));
}

// 二、以瀏覽器中的表單預設值記住本次變更，重新整理便還原。
const profile = document.getElementById("profile-form");
const profileResult = document.getElementById("profile-result");
const resetButton = profile.querySelector('[type="reset"]');
profile.addEventListener("input", () => {
    profileResult.textContent = "";
    resetButton.hidden = false;
});
profile.addEventListener("reset", () => {
    resetButton.hidden = true;
    profileResult.textContent = "已取消變更";
});
profile.addEventListener("submit", event => {
    event.preventDefault();
    for (const input of profile.querySelectorAll("input")) input.defaultValue = input.value;
    for (const select of profile.querySelectorAll("select")) {
        const chosen = select.value;
        for (const option of select.options) option.defaultSelected = (option.value === chosen);
        select.value = chosen;
    }
    resetButton.hidden = true;
    // 陳調整：存進會員資料，重新登入後還在（乙班：改成送到後端）
    const saved = window.NUIAuth && NUIAuth.saveProfile({
        displayName: profile.elements.displayName.value.trim(),
        height: profile.elements.height.value,
        weight: profile.elements.weight.value,
        fabric: profile.elements.fabric.value,
        style: profile.elements.style.value
    });
    profileResult.textContent = saved ? "個人資料已儲存" : "已在本次預覽儲存個人資料";
});

// 三、產生歷史消費紀錄，訂單的布料與風格不隨個人偏好更動。
const orderList = document.getElementById("orders");
function appendOrder(order) {
    const row = document.getElementById("order-template").content.firstElementChild.cloneNode(true);
    row.querySelector(".order-number strong").textContent = orderNumber(order);
    row.querySelector(".product-name").textContent = order.product;
    row.querySelector(".total b").textContent = money(order.unitPrice * order.quantity);
    const status = row.querySelector(".status");
    status.textContent = stages[order.status - 1];
    if (order.status < 5) status.classList.add("current");

    const image = row.querySelector(".product-photo");
    if (order.photo) {
        image.src = order.photo;
        image.alt = order.photoAlt;
        row.querySelector(".specs").classList.add("with-photo");
    } else {
        image.remove();
    }
    row.querySelector(".fabric").textContent = order.fabric;
    row.querySelector(".style").textContent = order.style;
    row.querySelector(".size").textContent = order.size;
    row.querySelector(".date").textContent = order.date;
    row.querySelector(".unit-price").textContent = money(order.unitPrice);
    row.querySelector(".quantity").textContent = order.quantity + " 件";

    stages.forEach((name, index) => {
        const step = document.createElement("li");
        const longLabel = document.createElement("span");
        longLabel.textContent = name;
        const shortLabel = document.createElement("span");
        shortLabel.textContent = shortStages[index];
        shortLabel.setAttribute("aria-hidden", "true");
        step.append(longLabel, shortLabel);
        if (index + 1 <= order.status) step.classList.add("reached");
        if (index + 1 === order.status) step.setAttribute("aria-current", "step");
        row.querySelector(".progress").append(step);
    });
    const shortcut = row.querySelector(".review-shortcut");
    if (order.status === 5) {
        const link = shortcut.querySelector("a");
        link.textContent = order.review ? "查看我的評論" : "撰寫評論";
        link.addEventListener("click", () => { focusReview = "review-" + order.id; });
    } else {
        shortcut.remove();
    }
    // 新版瀏覽器依 details 的 name 自動收合。舊版則在這裡關閉其他筆。
    row.addEventListener("toggle", () => {
        if (!row.open) return;
        for (const other of orderList.querySelectorAll("details[open]")) {
            if (other !== row) other.open = false;
        }
    });
    orderList.append(row);
    return row;
}

// 四、只顯示已完成的訂單。每一筆的分數與留言都屬於該商品。
const reviews = document.getElementById("reviews");
const reviewResult = document.getElementById("review-result");
function appendReview(order) {
    const row = document.getElementById("review-template").content.firstElementChild.cloneNode(true);
    row.id = "review-" + order.id;
    row.querySelector(".review-number").textContent = orderNumber(order);
    row.querySelector(".review-product").textContent = order.product;
    const form = row.querySelector(".editor");
    const edit = row.querySelector(".text-button");
    const score = form.elements.score;
    const comment = form.elements.comment;
    form.id = "editor-" + order.id;
    edit.setAttribute("aria-controls", form.id);

    function showSavedReview() {
        const result = row.querySelector(".score");
        const value = document.createElement("strong");
        value.textContent = order.review ? order.review.score : "—";
        result.replaceChildren(value, " / 100");
        row.querySelector(".comment").textContent = order.review ? order.review.comment : "尚未評論";
        edit.textContent = order.review ? "編輯" : "撰寫";
        edit.setAttribute("aria-label", edit.textContent + order.product + "的評論");
    }
    function closeEditor() {
        form.hidden = true;
        edit.setAttribute("aria-expanded", "false");
        edit.focus();
    }
    edit.addEventListener("click", () => {
        if (!form.hidden) {
            closeEditor();
            return;
        }
        reviewResult.textContent = "";
        score.value = order.review ? order.review.score : "";
        comment.value = order.review ? order.review.comment : "";
        comment.setCustomValidity("");
        form.hidden = false;
        edit.setAttribute("aria-expanded", "true");
        score.focus();
    });
    form.querySelector(".secondary").addEventListener("click", closeEditor);
    comment.addEventListener("input", () => comment.setCustomValidity(""));
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!comment.value.trim()) {
            comment.setCustomValidity("請輸入留言內容。");
            comment.reportValidity();
            return;
        }
        order.review = { score: Number(score.value), comment: comment.value.trim() };
        // 陳調整：評論存起來，重新整理後還在（乙班：改成送到後端）
        const member = window.NUIAuth && NUIAuth.get();
        const kept = member && window.NUIOrders && NUIOrders.saveReview(member.email, order.id, order.review);
        showSavedReview();
        closeEditor();
        reviewResult.textContent = orderNumber(order) + (kept ? " 的評論已儲存" : " 的評論已在本次預覽儲存");
    });
    showSavedReview();
    reviews.append(row);
}

// 陳調整：帶入這位會員之前存過的評論
if (window.NUIAuth && NUIAuth.get() && window.NUIOrders) {
    orders.forEach(order => {
        const saved = NUIOrders.getReview(NUIAuth.get().email, order.id);
        if (saved) order.review = saved;
    });
}
document.getElementById("order-count").textContent = "共 " + orders.length + " 筆";
orders.forEach((order, i) => {
    const row = appendOrder(order);
    if (location.hash === "#history" && i === 0) row.open = true;
});
if (!orders.length) orderList.textContent = "目前沒有消費紀錄。";
const completed = orders.filter(order => order.status === 5).reverse();
document.getElementById("review-count").textContent = "共 " + completed.length + " 筆";
completed.forEach(appendReview);
if (!completed.length) reviews.textContent = "目前沒有已完成的訂單。";

switchPage();
window.addEventListener("hashchange", switchPage);
const observer = new ResizeObserver(drawFrame);
observer.observe(account);
observer.observe(menu);

    const observer = new ResizeObserver(drawFrame);
observer.observe(account);
observer.observe(menu);
})(); 
