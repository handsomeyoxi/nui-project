(function () {
    // 快捷問題與回答
    const faqs = [
        { q: "可以取消或修改訂單嗎？", keys: ["取消", "改訂單", "修改", "改尺寸", "改地址"], a: "請盡快透過 Email 或 LINE 聯絡我們，並附上訂單編號。" },
        { q: "忘記密碼", keys: ["密碼"], a: "目前無法線上重設密碼，請聯絡我們協助。" },
        { q: "訂購流程是什麼？", quick: true, keys: ["流程", "步驟", "怎麼訂", "如何訂"], a: "提交設計 → 確認需求 → 確認報價 → 開始製作 → 完成配送。" },
        { q: "沒有設計圖可以訂製嗎？", quick: true, keys: ["設計圖", "沒有圖", "草圖"], a: "可以！你可以用文字描述想法，或與設計人員討論。" },
        { q: "怎麼上傳圖片？", keys: ["上傳", "照片", "圖片", "圖檔"], a: "請看「客戶支援」裡的設計圖片上傳指南。" },
        { q: "可以找設計師諮詢嗎？", keys: ["諮詢", "設計師", "預約"], a: "可以參考「設計諮詢」頁面。目前不提供線上預約。" },
        { q: "夏天適合什麼布料？", keys: ["夏", "涼", "透氣", "怕熱"], a: "推薦亞麻或棉，透氣性好，穿起來比較涼爽。" },
        { q: "冬天適合什麼布料？", keys: ["冬", "保暖", "怕冷"], a: "推薦羊毛，保暖性好，適合外套、大衣和套裝。" },
        { q: "正式場合穿什麼布料？", keys: ["正式", "婚禮", "面試", "西裝"], a: "可以考慮羊毛或絲綢，質感較正式。" },
        { q: "哪種布料耐穿好整理？", keys: ["耐用", "耐穿", "好洗", "皺"], a: "聚酯纖維抗皺好整理，牛仔布厚實耐磨。" },
        { q: "衣服怎麼清洗？", keys: ["清洗", "洗滌", "水洗", "乾洗", "縮水"], a: "不同布料的照顧方式不同，請聯絡我們確認。" },
        { q: "可以做哪些服裝？", quick: true, keys: ["哪些服裝", "款式", "t恤", "t-shirt", "襯衫", "褲", "外套", "大衣", "洋裝", "套裝"], a: "例如 T-Shirt、襯衫、褲子、外套、大衣、洋裝和套裝。" },
        { q: "有哪些風格？", keys: ["風格", "休閒", "街頭", "極簡", "和風", "前衛"], a: "休閒、正式、前衛、街頭、極簡、和風，可到「製作案例」參考。" },
        { q: "訂單進度", keys: ["訂單", "進度", "出貨了"], a: "登入後到會員中心查看。" },
        { q: "付款方式有哪些？", quick: true, keys: ["付款", "信用卡", "超商", "貨到"], a: "信用卡支付、貨到付款、超商付款。" },
        { q: "配送與運費", keys: ["配送", "運費", "寄送", "海外", "國外"], a: "配送資訊請看「客戶支援」頁面。" },
        { q: "可以退換貨嗎？", keys: ["退貨", "換貨", "退換", "退款", "瑕疵"], a: "退換貨政策請看「客戶支援」頁面。" },
        { q: "有哪些布料？", quick: true, keys: ["布料", "材質", "棉", "亞麻", "羊毛", "絲綢", "聚酯", "牛仔", "丹寧"], a: "棉、聚酯纖維免加價；牛仔布 +NT$200、亞麻 +NT$300、羊毛 +NT$600、絲綢 +NT$1,000。" },
        { q: "價格怎麼計算？", quick: true, keys: ["價", "多少錢", "費用", "預算"], a: "依照布料、設計複雜度及製作需求個別報價。" },
        { q: "製作要多久？", quick: true, keys: ["多久", "時間", "幾天", "急件"], a: "依設計及難度而定，確認訂單前會提供預計完成時間。" },
        { q: "怎麼量尺寸？", quick: true, keys: ["尺寸", "量身", "怎麼量", "身高", "體重"], a: "可以提供身體尺寸，或參考現有服裝的尺寸。" },
        { q: "要登入才能訂購嗎？", keys: ["登入", "註冊", "會員"], a: "瀏覽、客製化和購物車不用登入；結帳與會員中心需要先登入。" },
        { q: "怎麼聯絡你們？", quick: true, keys: ["聯絡", "真人", "客服", "email", "信箱", "line", "whatsapp"], a: "Email：nuicycu@gmail.com，也可以從「客戶支援」選單開啟 LINE 或 WhatsApp。" },
        { q: "謝謝", keys: ["謝謝", "感謝", "thank"], a: "不客氣！還有其他問題歡迎再問。" },
        { q: "打招呼", keys: ["你好", "哈囉", "嗨", "hello"], a: "你好！想了解布料、價格、尺寸還是訂單呢？" }
    ];
    const fallback = "這個問題目前無法自動回答，請透過電子郵件或 LINE 聯絡我們。";

    const style = document.createElement("style");
    style.textContent = `
        .chat-box { position: fixed; right: 20px; bottom: 20px; z-index: 2000;
            width: 340px; max-width: calc(100vw - 40px); height: 480px; max-height: calc(100dvh - 100px);
            display: flex; flex-direction: column; background: white; color: black;
            border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,.2); overflow: hidden; }
        .chat-box[hidden] { display: none; }
        .chat-head { display: flex; justify-content: space-between; align-items: center;
            padding: 14px 16px; background: black; color: white; }
        .chat-head button { background: none; border: none; color: white; font-size: 22px; cursor: pointer; }
        .chat-log { flex: 1; overflow-y: auto; padding: 16px; }
        .chat-msg { width: fit-content; max-width: 85%; margin-bottom: 10px; padding: 10px 12px;
            border-radius: 10px; background: #f0f0f0; font-size: 14px; line-height: 1.6;
            overflow-wrap: anywhere; }
        .chat-msg.me { margin-left: auto; background: black; color: white; }
        .chat-quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 12px 10px; }
        .chat-quick button { padding: 6px 10px; font-size: 12px; background: white; color: black;
            border: 1px solid #ccc; border-radius: 20px; cursor: pointer; }
        .chat-form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #ddd; }
        .chat-form input { flex: 1; min-width: 0; padding: 10px; font-size: 16px;
            border: 1px solid #ccc; border-radius: 6px; }
        .chat-form button { padding: 0 14px; background: black; color: white;
            border: none; border-radius: 6px; cursor: pointer; }
    `;
    document.head.appendChild(style);

    const box = document.createElement("div");
    box.className = "chat-box";
    box.hidden = true;
    box.innerHTML = `
        <div class="chat-head">
            <strong>NUI 線上客服</strong>
            <button type="button" aria-label="關閉">×</button>
        </div>
        <div class="chat-log" aria-live="polite"></div>
        <div class="chat-quick"></div>
        <form class="chat-form">
            <input type="text" placeholder="輸入你的問題" aria-label="輸入你的問題">
            <button type="submit">送出</button>
        </form>
    `;
    document.body.appendChild(box);

    const log = box.querySelector(".chat-log");
    const input = box.querySelector("input");

    function addMessage(text, isMe) {
        const msg = document.createElement("div");
        msg.className = isMe ? "chat-msg me" : "chat-msg";
        msg.textContent = text;
        log.appendChild(msg);
        log.scrollTop = log.scrollHeight;
    }

    function ask(text) {
        addMessage(text, true);
        const found = faqs.find(f => f.q === text) ||
            faqs.find(f => f.keys.some(k => text.toLowerCase().includes(k)));   
        setTimeout(() => addMessage(found ? found.a : fallback), 400);
    }

    faqs.filter(f => f.quick).forEach(function (f) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = f.q;
        button.onclick = () => ask(f.q);
        box.querySelector(".chat-quick").appendChild(button);
    });

    box.querySelector("form").onsubmit = function (e) {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        ask(text);
    };

    box.querySelector(".chat-head button").onclick = () => box.hidden = true;

    document.addEventListener("click", function (e) {
        if (!e.target.closest('a[href$="#live-chat"]')) return;
        e.preventDefault();
        box.hidden = false;
        input.focus();
    });

    addMessage("你好！我是自動回覆小幫手，可以點下方問題或直接輸入。");
})();
