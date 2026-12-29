// 委託內容確認（cart.html）專用程式　負責人：大山
// AI 輔助說明：ChatGPT 協助製作單件設計、清除確認及預覽表單。
// 點擊整列展開及收合由 HTML 的 details / summary 處理。
const removeButton = document.querySelector("#remove");
const clearDialog = document.querySelector("#confirm");
const designDialog = document.querySelector("#designer");
const designForm = document.querySelector("#design-form");
const itemRow = document.querySelector("#item");
const feedback = document.querySelector("#feedback");
const undoButton = document.querySelector("#undo");
const metrics = document.querySelector("#metrics");
const fields = designForm.elements;
let removedItem = null;

removeButton.addEventListener("click", () => clearDialog.showModal());
document.querySelectorAll(".cancel").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
});

// 以下為前端預覽。整合後由 cart.jsp 顯示登入會員的設計。
function showCart() {
    const state = cartDemo.read();
    const item = state.item;
    removeButton.hidden = !item;
    document.querySelector("#has-item").hidden = !item;
    document.querySelector("#empty").hidden = Boolean(item);
    undoButton.hidden = !removedItem;

    if (!item) {
        document.querySelector("#empty-text").textContent = removedItem
            ? `已移除${removedItem.clothing ?? "不對稱立領夾克"}。你可以復原這件設計。`
            : "你可以重新選擇布料與尺寸，開始新的設計。";
        return;
    }

    const info = cartDemo.info(item);
    document.querySelector("#product-image").src =
    item.image || "img/nui-jacket.png";
    document.querySelector("#product-name").textContent = item.clothing ?? "不對稱立領夾克";
    document.querySelector("#product-subtitle").textContent = "Custom " + info.clothing;
    document.querySelector("#clothing-name").textContent = item.clothing ?? "夾克";
    document.querySelector("#confirm-text").textContent =
    "將從購物車移除「" +
    (item.clothing ?? "不對稱立領夾克") +
    "」，已提交的訂單不受影響。";
    document.querySelector("#description").textContent = info.description;
    document.querySelector("#base").textContent = info.base;
    document.querySelector("#total").textContent = info.total;
    document.querySelector("#extra").textContent = info.extra;
    document.querySelector("#fabric-name").textContent = info.fabric;
    document.querySelector("#size-name").textContent = info.size;
    document.querySelector("#notes").textContent = item.notes || "無";
    const measurements = document.querySelector("#measurements");
    measurements.hidden = item.fit !== "custom";
    const values = item.measurements ?? {
        "肩寬": item.shoulder,
        "胸圍": item.chest,
        "衣長": item.lengthCm,
        "袖長": item.sleeve
    };
    
    measurements.replaceChildren();
    
    for (const [name, value] of Object.entries(values)) {
        const span = document.createElement("span");
        span.textContent = `${name} ${value} cm`;
        measurements.appendChild(span);
    }
}

function updateItem(item, message) {
    const state = cartDemo.read();
    state.item = item;
    const saved = cartDemo.save(state);
    showCart();
    feedback.textContent = saved ? message : "瀏覽器無法暫存設計，跨頁預覽請開啟網站儲存功能。";
}

// 由於展示版沒有載入組員的客製化頁面，先以小視窗調整同一件夾克。
function updateOptions() {
    const custom = fields.fit.value === "custom";
    metrics.hidden = !custom;
    metrics.disabled = !custom;
    document.querySelector("#estimate").textContent = cartDemo.info({
        fabric: fields.fabric.value, fit: fields.fit.value
    }).total;
}

function editDesign(event) {
    if (event) event.preventDefault();
    const current = cartDemo.read().item;
    const item = current || cartDemo.sample;
    for (const key of Object.keys(cartDemo.sample)) {
        fields.namedItem(key).value = item[key];
    }
    document.querySelector("#design-title").textContent = current ? "調整訂製內容" : "開始訂製夾克";
    document.querySelector("#save-design").textContent = current ? "更新購物車" : "加入購物車";
    updateOptions();
    designDialog.showModal();
}

if (previewOnly) {
    document.querySelectorAll(".design-link").forEach(link => {
        link.href = "cart.html#design";
        link.addEventListener("click", editDesign);
        link.setAttribute("aria-haspopup", "dialog");
    });
    fields.fabric.addEventListener("change", updateOptions);
    fields.fit.addEventListener("change", updateOptions);

    designForm.addEventListener("submit", event => {
        event.preventDefault();
        const item = {
            fabric: fields.fabric.value,
            fit: fields.fit.value,
            shoulder: Number(fields.shoulder.value),
            chest: Number(fields.chest.value),
            lengthCm: Number(fields.lengthCm.value),
            sleeve: Number(fields.sleeve.value),
            notes: fields.notes.value.trim()
        };
        removedItem = null;
        designDialog.close();
        itemRow.open = true;
        updateItem(item, "已更新購物車中的設計。");
        itemRow.querySelector("summary").focus();
    });

    document.querySelector("#clear-form").addEventListener("submit", event => {
        event.preventDefault();
        removedItem = cartDemo.read().item;
        clearDialog.close();
        updateItem(null, "");
        document.querySelector("#empty-title").focus();
    });
    undoButton.addEventListener("click", () => {
        const item = removedItem;
        removedItem = null;
        updateItem(item, "已復原設計。");
        itemRow.querySelector("summary").focus();
    });

    // 使用瀏覽器返回時也同步已清空的購物車。
    window.addEventListener("pageshow", () => {
        feedback.textContent = "";
        showCart();
    });
    showCart();
    if (location.hash === "#design") editDesign();
}
