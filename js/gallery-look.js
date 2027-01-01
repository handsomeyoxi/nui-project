(() => {
  // ★ 每套穿搭用到哪幾件（請照實際照片修改檔名）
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
  const KEY = "nui_cart";
  const label = { top:"上衣", pants:"褲子", outer:"外套" };
  const grid = document.getElementById("caseGrid");

  document.head.insertAdjacentHTML("beforeend", `<style>
    #caseGrid img{cursor:pointer}
    #look{width:min(720px,92vw);border:0;border-radius:12px;padding:24px}
    #look::backdrop{background:rgba(0,0,0,.5)}
    #look .items{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}
    #look .items img{width:100%;aspect-ratio:3/4;object-fit:cover}
    #look button{padding:10px 20px;border:1px solid #111;border-radius:99px;cursor:pointer}
    #look #add{background:#111;color:#fff}
  </style>`);
  document.body.insertAdjacentHTML("beforeend", `<dialog id="look"></dialog>`);
  const box = document.getElementById("look");

  grid.addEventListener("click", e => {
    if (e.target.tagName !== "IMG") return;
    const id = e.target.getAttribute("src").split("/").pop().replace(/\.\w+$/, "");
    const path = e.target.getAttribute("src").replace("images/gallery/", "");
    const files = looks[id] || (label[path.split("/")[0]] ? [path] : null);
    if (!files) return;
    box.innerHTML = `<h2>${e.target.nextElementSibling.textContent}</h2>
      <div class="items">${files.map(f => {
        const type = label[f.split("/")[0]];
        return `<div data-file="${f}">
          <img src="images/gallery/${f}" alt="${type}">
          <label><input type="checkbox" checked> ${type}</label>
          <select aria-label="尺寸"><option>S</option><option selected>M</option><option>L</option><option>XL</option></select>
        </div>`;
      }).join("")}</div>
      <p id="msg"></p>
      <button id="add">加入購物車</button> <button id="close">關閉</button>`;
    box.showModal();
  });

  box.addEventListener("click", e => {
    if (e.target.id === "close") box.close();
    if (e.target.id !== "add") return;
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
    const picked = [...box.querySelectorAll("[data-file]")].filter(d => d.querySelector("input").checked);
    picked.forEach(d => {
      const file = d.dataset.file, size = d.querySelector("select").value;
      const same = cart.find(c => c.file === file && c.size === size);
      if (same) same.qty++;
      else cart.push({ file, size, qty: 1, name: d.querySelector("label").textContent.trim(), image: `images/gallery/${file}` });
    });
    localStorage.setItem(KEY, JSON.stringify(cart));
    document.getElementById("msg").innerHTML = picked.length
      ? `已加入 ${picked.length} 件。<a href="cart.html">查看購物車</a>` : "請先勾選商品。";
  });
})();
