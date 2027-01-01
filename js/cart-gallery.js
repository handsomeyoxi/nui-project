(() => {
  const KEY = "nui_cart";
  const read = () => {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  };

  document.head.insertAdjacentHTML("beforeend", `<style>
    #products ul{list-style:none;padding:0}
    #products li{display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid #ddd}
    #products img{width:90px;aspect-ratio:3/4;object-fit:cover}
    #products li div{flex:1;min-width:120px}
    #products button{min-width:36px;padding:6px 12px;border:1px solid #999;border-radius:99px;background:none;cursor:pointer}
    body.has-products #empty:has(#undo[hidden]){display:none}
  </style>`);
  document.querySelector("#feedback").insertAdjacentHTML("beforebegin",
    `<section id="products" aria-label="選購單品"><h2>選購單品</h2><ul></ul></section>`);
  const section = document.querySelector("#products");

  function show() {
    const cart = read();
    section.hidden = cart.length === 0;
    document.body.classList.toggle("has-products", cart.length > 0);
    section.querySelector("ul").innerHTML = cart.map((c, i) => `
      <li data-i="${i}">
        <img src="${c.image}" alt="${c.name}">
        <div><strong>${c.name}</strong><br>尺寸 ${c.size}</div>
        <button type="button" data-act="minus" aria-label="減少數量">−</button>
        <span>${c.qty} 件</span>
        <button type="button" data-act="plus" aria-label="增加數量">＋</button>
        <button type="button" data-act="remove">移除</button>
      </li>`).join("");
  }

  section.addEventListener("click", e => {
    const act = e.target.dataset.act;
    if (!act) return;
    const cart = read();
    const i = Number(e.target.closest("li").dataset.i);
    if (!cart[i]) return show();
    if (act === "plus") cart[i].qty++;
    if (act === "minus") cart[i].qty = Math.max(1, cart[i].qty - 1);
    if (act === "remove") cart.splice(i, 1);
    localStorage.setItem(KEY, JSON.stringify(cart));
    show();
  });

  window.addEventListener("pageshow", show);
  show();
})();
