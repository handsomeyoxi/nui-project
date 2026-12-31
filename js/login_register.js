// AI 輔助說明：ChatGPT 依組員的版面與欄位規格編寫分頁外框、選單及前端驗證。
// 合併其他網頁、接上乙班的 JSP 時，可分別關閉這兩個預覽選項。
const previewOnly = true;
const standalone = false;

// 一、用目前分頁的位置畫出連續的圓角外框。
const member = document.querySelector(".member");
const activeTab = member.querySelector('[aria-current="page"]');
const formArea = member.querySelector(".form-area");
const svgNS = "http://www.w3.org/2000/svg";
const outline = document.createElementNS(svgNS, "svg");
const line = document.createElementNS(svgNS, "path");
outline.setAttribute("class", "member-outline");
outline.setAttribute("aria-hidden", "true");
outline.append(line);
member.append(outline);

// 每個轉角的前後各留一段距離，以二次貝茲曲線 Q 圓滑銜接。
function roundCorners(points, radius) {
    let path = "";
    const count = points.length;
    for (let i = 0; i < count; i++) {
        const [x, y] = points[i];
        const before = points[(i + count - 1) % count];
        const after = points[(i + 1) % count];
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
    const box = member.getBoundingClientRect();
    const tab = activeTab.getBoundingClientRect();
    const w = box.width;
    const x = tab.left - box.left;
    const y = tab.top - box.top;
    const right = x + tab.width;
    const bottom = y + tab.height;
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    let corners;
    if (mobile) {
        // 手機的照片在外框之外。
        const h = formArea.getBoundingClientRect().bottom - box.top;
        corners = [[x, 0], [right, 0], [right, bottom], [w, bottom], [w, h], [0, h]];
        if (x > 0) corners.push([0, bottom], [x, bottom]);
    } else {
        const h = box.height;
        corners = [[0, y], [0, bottom], [right, bottom], [right, h], [w, h], [w, 0]];
        if (y > 0) corners.push([right, 0], [right, y]);
    }
    line.setAttribute("d", roundCorners(corners, mobile ? 10 : 17));
    member.classList.add("outlined");
}
drawFrame();
const resize = new ResizeObserver(drawFrame);
resize.observe(member);
resize.observe(formArea);
resize.observe(activeTab);

// 二、密碼顯示開關。每個按鈕只控制自己對應的輸入框。
document.querySelectorAll(".eye").forEach(function (button) {
    const input = document.getElementById(button.getAttribute("aria-controls"));
    const name = input.labels[0].textContent;
    button.addEventListener("click", function () {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", String(show));
        button.setAttribute("aria-label", (show ? "隱藏" : "顯示") + name);
    });
});

// 三、會員表單。瀏覽器預覽不傳送、記錄或儲存帳號密碼。
const form = member.querySelector("form");
const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const feedback = form.querySelector(".feedback");
form.noValidate = true;

function comparePasswords() {
    if (!confirmPassword) return;
    const mismatch = confirmPassword.value !== "" && confirmPassword.value !== password.value;
    confirmPassword.setCustomValidity(mismatch ? "兩次輸入的密碼不同，請再確認。" : "");
}

function validate() {
    // 會員帳號統一使用 Email（登入與註冊都檢查格式）；陳調整
    if (username.value.trim() === "") return [username, "請輸入 Email。"];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username.value.trim())) {
        return [username, "Email 格式不正確，例如 you@example.com。"];
    }
    if (!password.value) return [password, "請輸入密碼。"];
    if (confirmPassword) {
        if (password.value.length < 4 || password.value.length > 50) {
            return [password, "密碼長度須為 4–50 個字元。"];
        }
        if (!confirmPassword.value) return [confirmPassword, "請再次輸入密碼。"];
        comparePasswords();
        if (!confirmPassword.validity.valid) {
            return [confirmPassword, confirmPassword.validationMessage];
        }
    }
    return null;
}

form.addEventListener("input", function () {
    comparePasswords();
    form.querySelectorAll("[aria-invalid]").forEach(input => input.removeAttribute("aria-invalid"));
    feedback.textContent = "";
    feedback.classList.remove("error");
});
form.addEventListener("submit", function (event) {
    if (previewOnly) event.preventDefault();
    const problem = validate();
    if (problem) {
        event.preventDefault();
        const [field, text] = problem;
        field.setAttribute("aria-invalid", "true");
        feedback.textContent = text;
        feedback.classList.add("error");
        field.focus();
        return;
    }
    if (previewOnly) {
        // 前端模擬註冊與登入（js/auth.js）：只有註冊過的 Email 才能登入，成功後回到原本要去的頁面；陳調整
        // 乙班：接上 JSP 後由後端驗證帳密並建立 session，這段模擬可移除
        if (!window.NUIAuth) return;
        const result = confirmPassword
            ? NUIAuth.register(username.value, password.value)
            : NUIAuth.login(username.value, password.value);
        if (!result.ok) {
            feedback.classList.add("error");
            feedback.textContent = result.message;
            (confirmPassword ? username : (result.message.indexOf("密碼") === 0 ? password : username)).focus();
            return;
        }
        feedback.classList.remove("error");
        if (confirmPassword) {
            // 註冊成功：帶著 Email 到登入頁，請會員用新帳號登入（保留登入後要回去的頁面）
            feedback.textContent = "註冊成功！正在前往登入頁…";
            const next = new URLSearchParams(location.search).get("next");
            setTimeout(function () {
                location.href = "login.html?registered=" + encodeURIComponent(result.email) +
                    (next ? "&next=" + encodeURIComponent(next) : "");
            }, 900);
            return;
        }
        feedback.textContent = "登入成功，正在前往下一步…";
        setTimeout(function () { location.href = NUIAuth.nextPage(result.user); }, 900);
    }
});

// 從購物車被導來登入時：顯示提示，並讓「註冊／登入」連結保留要回去的頁面；陳調整
(function () {
    const params = new URLSearchParams(location.search);
    const next = params.get("next");
    if (params.get("registered")) {
        // 剛註冊完：預先帶入 Email，提示用新帳號登入
        username.value = params.get("registered");
        feedback.classList.remove("error");
        feedback.textContent = "註冊成功！請用剛剛註冊的 Email 與密碼登入。";
        password.focus();
    } else if (params.get("reason") === "admin") {
        feedback.classList.add("error");
        feedback.textContent = "管理後台需要管理員帳號，請先登入。";
    } else if (params.get("reason") === "login") {
        feedback.classList.add("error");
        feedback.textContent = "請先登入會員，再繼續結帳。還沒有帳戶可以先免費註冊。";
    }
    if (next) {
        document.querySelectorAll('a[href="register.html"], a[href="login.html"]').forEach(function (link) {
            if (link.closest(".nav_action")) return;
            link.href = link.getAttribute("href") + "?next=" + encodeURIComponent(next);
        });
    }
})();

// 預覽攔截準備好才啟用送出按鈕。
form.querySelector(".submit").disabled = false;

// 四、桌機下拉選單與手機漢堡選單。
// 全站已改用首頁的導覽列（js/header.js 負責漢堡選單），找不到舊選單時略過這段；陳調整
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("main-menu");
if (toggle && menu) {
    const groups = menu.querySelectorAll("details");
    function closeMenu() {
        groups.forEach(group => group.open = false);
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "開啟選單");
    }
    toggle.addEventListener("click", function () {
        if (menu.classList.contains("open")) {
            closeMenu();
        } else {
            menu.classList.add("open");
            toggle.setAttribute("aria-expanded", "true");
            toggle.setAttribute("aria-label", "關閉選單");
        }
    });
    groups.forEach(function (group) {
        group.addEventListener("toggle", function () {
            if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
        });
    });
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".site-header") || event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;
        const group = menu.querySelector("details[open]");
        if (group) {
            group.open = false;
            group.querySelector("summary").focus();
        } else if (menu.classList.contains("open")) {
            closeMenu();
            toggle.focus();
        }
    });
    window.matchMedia("(max-width: 900px)").addEventListener("change", closeMenu);
}

// 五、預覽版保留組員的頁面入口。合併後，超連結使用 HTML 中的相對路徑。
const topics = {
    brand: ["關於 NUI", "從一張穿搭照片或手繪草圖出發，選擇布料、說明尺寸和想修改的細節，將理想中的服裝變成現實。"],
    premium: ["Premium 介紹", "一般會員可提出單件服裝委託。Premium 規劃提供多件訂製、整套穿搭及更完整的設計諮詢，目前尚未開放申請。"],
    upload: ["上傳設計圖", "準備一張自己的設計稿或參考照片，並說明希望保留的剪裁、花紋或細節。"],
    customize: ["選擇款式與布料", "依序選擇服裝類型、布料和尺寸，再補充版型、顏色及裝飾需求。"],
    consultation: ["專人設計諮詢", "若不確定材質或尺寸，可以先整理穿著場合、喜歡的版型及參考照片，再與設計師討論。"],
    materials: ["選擇布料", "可從天然纖維、合成纖維與其他材質中選擇。挑選時也可以考慮季節、穿著場合與清洗方式。"],
    natural: ["天然纖維", "棉、亞麻、羊毛與絲綢都屬於天然纖維，適合依觸感和穿著季節進一步挑選。"],
    synthetic: ["合成纖維", "選項包含聚酯纖維、尼龍與彈性纖維，可依服裝的活動需求挑選。"],
    other: ["其他材質", "可以在設計需求裡說明想使用絲絨、牛仔布或皮革，以及希望使用的部位。"],
    gallery: ["製作案例", "從服裝風格或作品類型尋找靈感。喜歡某件作品時，可以記下領口、袖型或剪裁，作為諮詢參考。"],
    styles: ["服裝風格", "探索休閒、正式、前衛、街頭、極簡與和風設計，找到適合自己的穿搭方向。"],
    types: ["作品類型", "依上衣、褲子、外套、套裝或整體穿搭尋找設計靈感。"],
    faq: ["常見問題", "沒有完整設計稿也能諮詢嗎？可以先準備參考圖片，註明喜歡的細節，以及希望調整的地方。"],
    size: ["尺寸指南", "選一件合身的衣服平放，量出肩寬、胸寬、衣長及袖長，並標明單位。胸寬是平量數值，請和胸圍分開註記。"],
    shipping: ["配送資訊", "配送資料會在確認委託內容之後填寫，實際交期須待設計與製作規格確認。"],
    contact: ["聯絡我們", "請透過 NUI 主站的客戶支援入口聯繫。諮詢設計時，建議附上服裝類型與希望調整的細節。"],
    terms: ["服務條款", "此會員頁為前端預覽，未開放交易。完整服務條款待與主站整合。"],
    privacy: ["隱私權政策", "這個預覽頁只在瀏覽器比對輸入內容，不會將表單資料送往伺服器。正式政策以整合後的主站為準。"],
    instagram: ["Instagram", "NUI 的 Instagram 連結尚未提供，可先透過主站的客戶支援聯繫。"],
    facebook: ["Facebook", "NUI 的 Facebook 連結尚未提供，可先透過主站的客戶支援聯繫。"]
};
const info = document.getElementById("information");
const homepage = "index.html";
// 獨立預覽的 index.html 是登入頁，需直接連至組員的首頁。
document.querySelectorAll(".home-link, .back-link").forEach(function (link) {
    link.href = standalone ? homepage : "index.html";
});
document.querySelectorAll("[data-section]").forEach(function (link) {
    if (link.classList.contains("wordmark")) return;
    link.addEventListener("click", function (event) {
        event.preventDefault();
        const [title, text] = topics[link.dataset.section];
        info.querySelector("h2").textContent = title;
        info.querySelector("p").textContent = text;
        if (typeof closeMenu === "function") closeMenu();   // 舊選單已移除時略過；陳調整
        info.showModal();
    });
});
info.querySelector(".close-dialog").addEventListener("click", () => info.close());
info.addEventListener("click", function (event) {
    const bounds = info.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) info.close();
});
