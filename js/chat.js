(function () {
    // 快捷問題與回答
    const faqs = [
        { q: "沒有設計圖可以訂製嗎？", keys: ["設計圖", "沒有圖"], a: "可以！你可以用文字描述想法，或與設計人員討論。" },
        { q: "價格怎麼計算？", keys: ["價", "多少錢", "費用"], a: "依照布料、設計複雜度及製作需求個別報價。" },
        { q: "製作要多久？", keys: ["多久", "時間", "幾天"], a: "依設計及難度而定，確認訂單前會提供預計完成時間。" },
        { q: "怎麼量尺寸？", keys: ["尺寸", "量"], a: "可以提供身體尺寸，或參考現有服裝的尺寸。" }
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
            faqs.find(f => f.keys.some(k => text.includes(k)));
        setTimeout(() => addMessage(found ? found.a : fallback), 400);
    }

    faqs.forEach(function (f) {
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
