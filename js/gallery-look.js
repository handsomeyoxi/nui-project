(() => {
  const defaults = {
    top:      ["實穿的上衣款式，可單穿或作為內搭。", "棉、亞麻或混紡", "冷水洗滌，避免高溫烘乾"],
    pants:    ["注重版型與活動舒適度的褲款。", "棉質斜紋布、牛仔布或混紡", "翻面洗滌，陰乾"],
    outer:    ["增加層次、方便穿脫的外套。", "棉、羊毛或聚酯纖維", "依布料選擇手洗或乾洗"],
    suit:     ["上下成套的設計，整體感完整。", "羊毛或聚酯混紡", "建議乾洗"],
    outfit:   ["上衣、下身與配件的完整搭配示例。", "依單品而定", "依各單品洗標分開清洗"]
  };
  const styleDefault = ["整套穿搭示例，呈現該風格的比例與配色。", "依單品而定", "依各單品洗標分開清洗"];

  const details = {
    "casual-1": ["米白開襟針織衫配灰色 T 恤與淺藍牛仔褲，溫柔好搭。", "針織棉、棉、牛仔布", "針織衫平放晾乾"],
    "casual-2": ["深灰連帽外套配白色內搭與黑色束口褲，輕鬆好活動。", "棉質毛圈布、棉", "翻面冷水洗"],
    "casual-3": ["深藍條紋長袖配白色寬褲，再以灰色針織衫點綴。", "棉、針織混紡", "深淺色分開洗"],
    "casual-4": ["卡其工裝外套配印花 T 恤與軍綠長褲，耐看又俐落。", "棉質斜紋布、棉", "冷水洗滌，陰乾"]
  };

  const looks = {
    "casual-1": ["top/top-1.jpg", "pants/pants-1.jpg", "outer/outer-1.jpg"],
    "casual-2": ["top/top-2.jpg", "pants/pants-2.jpg", "outer/outer-2.jpg"],
    "casual-3": ["top/top-3.jpg", "pants/pants-3.jpg", "outer/outer-3.jpg"],
    "casual-4": ["top/top-33.jpg", "pants/pants-5.jpg", "outer/outer-6.jpg"],
    "casual-5": ["top/top-4.jpg", "pants/pants-4.jpg", "outer/outer-37.jpg"],
    "formal-1": ["top/top-32.jpg", "pants/pants-36.jpg", "outer/outer-31.jpg"],
    "formal-2": ["top/top-34.jpg", "pants/pants-37.jpg", "outer/outer-32.jpg"],
    "formal-3": ["top/top-35.jpg", "pants/pants-38.jpg", "outer/outer-33.jpg"],
    "formal-4": ["top/top-37.jpg", "pants/pants-40.jpg", "outer/outer-35.jpg"],
    "formal-5": ["top/top-36.jpg", "pants/pants-39.jpg", "outer/outer-34.jpg"],
    "avant-1": ["pants/pants-10.jpg", "outer/outer-8.jpg"],
    "avant-2": ["top/top-8.jpg", "pants/pants-9.jpg"],
    "avant-3": ["top/top-7.jpg", "pants/pants-8.jpg"],
    "avant-4": ["top/top-6.jpg", "pants/pants-7.jpg"],
    "avant-5": ["pants/pants-6.jpg", "outer/outer-7.jpg"],
    "avant-6": ["top/top-40.jpg", "pants/pants-41.jpg", "outer/outer-38.jpg"],
    "avant-7": ["top/top-41.jpg", "pants/pants-42.jpg", "outer/outer-39.jpg"],
    "avant-8": ["top/top-42.jpg", "pants/pants-43.jpg", "outer/outer-40.jpg"],
    "street-1": ["top/top-9.jpg", "pants/pants-11.jpg", "outer/outer-36.jpg"],
    "street-2": ["top/top-10.jpg", "pants/pants-12.jpg", "outer/outer-9.jpg"],
    "street-3": ["top/top-11.jpg", "pants/pants-13.jpg", "outer/outer-10.jpg"],
    "street-4": ["top/top-12.jpg", "pants/pants-14.jpg", "outer/outer-11.jpg"],
    "street-5": ["top/top-13.jpg", "pants/pants-15.jpg", "outer/outer-12.jpg"],
    "minimal-1": ["top/top-14.jpg", "pants/pants-16.jpg"],
    "minimal-2": ["top/top-15.jpg", "pants/pants-17.jpg"],
    "minimal-3": ["top/top-5.jpg", "pants/pants-18.jpg", "outer/outer-4.jpg"],
    "minimal-4": ["top/top-38.jpg", "pants/pants-19.jpg", "outer/outer-15.jpg"],
    "minimal-5": ["top/top-39.jpg", "pants/pants-20.jpg", "outer/outer-16.jpg"],
    "japanese-1": ["top/top-18.jpg", "pants/pants-21.jpg", "outer/outer-18.jpg"],
    "japanese-2": ["top/top-17.jpg", "pants/pants-22.jpg", "outer/outer-17.jpg"],
    "japanese-3": ["top/top-19.jpg", "pants/pants-23.jpg", "outer/outer-19.jpg"],
    "japanese-4": ["top/top-16.jpg", "pants/pants-24.jpg", "outer/outer-21.jpg"],
    "japanese-5": ["top/top-20.jpg", "pants/pants-25.jpg", "outer/outer-22.jpg"],
    "suit-1": ["top/top-21.jpg", "pants/pants-26.jpg", "outer/outer-23.jpg"],
    "suit-2": ["top/top-22.jpg", "pants/pants-27.jpg", "outer/outer-24.jpg"],
    "suit-3": ["top/top-23.jpg", "pants/pants-28.jpg", "outer/outer-25.jpg"],
    "suit-4": ["top/top-24.jpg", "pants/pants-29.jpg", "outer/outer-26.jpg"],
    "suit-5": ["top/top-25.jpg", "pants/pants-30.jpg", "outer/outer-27.jpg"],
    "outfit-1": ["top/top-31.jpg", "pants/pants-35.jpg", "outer/outer-20.jpg"],
    "outfit-2": ["top/top-29.jpg", "pants/pants-33.jpg", "outer/outer-29.jpg"],
    "outfit-3": ["top/top-27.jpg", "pants/pants-32.jpg", "outer/outer-5.jpg"],
    "outfit-4": ["pants/pants-31.jpg", "outer/outer-28.jpg"],
    "outfit-5": ["top/top-30.jpg", "pants/pants-34.jpg", "outer/outer-30.jpg"]
  };
  const names = { top:"上衣", pants:"褲子", outer:"外套" };

  document.head.insertAdjacentHTML("beforeend", `<style>
    #caseGrid img{cursor:pointer}
    #look{width:min(760px,92vw);box-sizing:border-box;border:0;border-radius:12px;padding:24px}
    #look::backdrop{background:rgba(0,0,0,.5)}
    #look .detail{display:flex;flex-wrap:wrap;gap:24px}
    #look img{width:320px;max-width:100%;object-fit:contain;align-self:flex-start}
    #look .text{flex:1;min-width:220px}
    #look dt{font-weight:700;margin-top:14px} #look dd{margin:0}
    #look .parts{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
    #look .parts figure{margin:0;width:110px;text-align:center;cursor:pointer}
    #look .parts img{width:110px;aspect-ratio:3/4;object-fit:cover}
    #look button{margin-right:8px;margin-top:20px;padding:10px 24px;border:1px solid #111;border-radius:99px;background:none;cursor:pointer}
  </style>`);
  document.body.insertAdjacentHTML("beforeend", `<dialog id="look"></dialog>`);
  const box = document.getElementById("look");

  function open(src, title, back) {
    const [folder, file] = src.split("/").slice(-2);
    const id = file.replace(/\.\w+$/, "");

    const typeNames = { top:"上衣", pants:"褲子", outer:"外套", suit:"套裝作品", outfit:"整體穿搭" };
    const priceKey = { top:"T-Shirt", pants:"Pants", outer:"Jacket", suit:"Set-up" };
    const styleNames = { casual:"休閒風格", formal:"正式服裝", avant:"前衛時尚", street:"街頭風格", minimal:"極簡風格", japanese:"和風設計" };

    const fullTitle = back ? back.title : title;
    const styleCode = Object.keys(styleNames).find(k => fullTitle.startsWith(styleNames[k]));
    const typeName = typeNames[folder] || "整體穿搭";

    const pieces = looks[id] || [];
    const priced = priceKey[folder] ? [folder] : pieces.map(f => f.split("/")[0]);

    const [intro, material, care] = details[id] || defaults[folder] || styleDefault;
    const text = details[id] || !styleCode ? intro : `${STYLE_INFO[styleCode].desc}${intro}`;
    const firstFabric = { suit:"wool", outer:"wool" }[folder] || "cotton";

    const parts = pieces.map(f =>
      `<figure data-part="${f}" tabindex="0"><img src="images/gallery/${f}" alt="${names[f.split("/")[0]]}" onerror="this.parentElement.remove()">${names[f.split("/")[0]]}</figure>`).join("");
    box.innerHTML = `<div class="detail">
        <img src="${src}" alt="${title}">
        <div class="text">
          <h2>${title}</h2>
          <dl>
            <dt>風格</dt><dd>${styleCode ? styleNames[styleCode] : "通用款"}</dd>
            <dt>服裝類型</dt><dd>${typeName}</dd>
            <dt>布料</dt><dd><select id="lookFabric" aria-label="選擇布料">${FABRICS.map(f =>
              `<option value="${f.code}" ${f.code === firstFabric ? "selected" : ""}>${f.name}（${f.extra ? "+NT$" + f.extra.toLocaleString() : "不加價"}）</option>`).join("")}</select>
              <br><small>參考建議：${material}</small></dd>
            <dt>預估價格</dt><dd><strong id="lookPrice"></strong><br><small>實際金額以設計確認後為準。</small></dd>
            <dt>產品介紹</dt><dd>${text}</dd>
            <dt>清洗保養</dt><dd>${care}</dd>
          </dl>
          ${parts ? `<h3>這套包含</h3><div class="parts">${parts}</div>` : ""}
          <p><small>圖片為設計示例，材質以實際訂製內容為準。</small></p>
          <a href="materials.html">認識布料</a> ・ <a href="customize.html">開始客製化</a><br>
          ${back ? `<button type="button" data-act="back">返回整套</button>` : ""}<button type="button" data-act="close">關閉</button>
        </div>
      </div>`;

    const select = box.querySelector("#lookFabric");
    const updatePrice = () => {
      const extra = FABRICS.find(f => f.code === select.value).extra;
      const total = priced.reduce((sum, t) => sum + CLOTHING_PRICES[priceKey[t]] + extra, 0);
      box.querySelector("#lookPrice").textContent =
        "NT$" + total.toLocaleString() + (priced.length > 1 ? `（${priced.length} 件合計）` : "");
    };
    select.onchange = updatePrice;
    updatePrice();

    box.onclick = e => {
      const part = e.target.closest("[data-part]");
      if (part) open("images/gallery/" + part.dataset.part, names[part.dataset.part.split("/")[0]], { src, title });
      else if (e.target.dataset.act === "back") open(back.src, back.title);
      else if (e.target === box || e.target.dataset.act === "close") box.close();
    };
    box.onkeydown = e => { if (e.key === "Enter" && e.target.dataset.part) e.target.click(); };
    box.style.margin = "auto"; // 彈窗置中
    if (!box.open) box.showModal();
  }

  document.getElementById("caseGrid").addEventListener("click", e => {
    if (e.target.tagName !== "IMG") return;
    open(e.target.getAttribute("src"), e.target.closest("figure").querySelector("h3").textContent);
  });
  const item = new URLSearchParams(location.search.split("?").pop()).get("item");
  if (item) document.querySelector(`#caseGrid img[src$="/${item}.jpg"]`)?.click();
})();
