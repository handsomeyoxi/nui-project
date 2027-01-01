(() => {
  const styles = {
    casual:["休閒風格","舒適寬鬆、好活動，適合每天穿。","casual"],
    formal:["正式服裝","俐落合身，適合面試與重要場合。","formal"],
    avant:["前衛時尚","不對稱剪裁與層次，實驗性的輪廓。","avant-garde"],
    street:["街頭風格","落肩、工裝與大膽配色。","street"],
    minimal:["極簡風格","乾淨線條、低彩度，重視版型。","minimal"],
    japanese:["和風設計","交領、寬袖與自然布料。","japanese"],
    suit:["西裝套裝","成套剪裁、結構感強，適合商務與正式場合。","suit"],
    outfit:["整體穿搭","從上衣、下身到配件與鞋履的完整搭配，注重整體比例與風格一致性。","outfit"],
  };
  const types = {top:"上衣",pants:"褲子",outer:"外套",suit:"套裝作品",outfit:"整體穿搭"};
  const folders = {
    casual:   ["casual-1.jpg","casual-2.jpg","casual-3.jpg","casual-4.jpg","casual-5.jpg"],
    formal:   ["formal-1.jpg","formal-2.jpg","formal-3.jpg","formal-4.jpg","formal-5.jpg"],
    avant:    ["avant-1.jpg","avant-2.jpg","avant-3.jpg","avant-4.jpg","avant-5.jpg"],
    street:   ["street-1.jpg","street-2.jpg","street-3.jpg","street-4.jpg","street-5.jpg"],
    minimal:  ["minimal-1.jpg","minimal-2.jpg","minimal-3.jpg","minimal-4.jpg","minimal-5.jpg"],
    japanese: ["japanese-1.jpg","japanese-2.jpg","japanese-3.jpg","japanese-4.jpg","japanese-5.jpg"],
    suit:     ["suit-1.jpg","suit-2.jpg","suit-3.jpg","suit-4.jpg","suit-5.jpg"],
    outfit:   ["outfit-1.jpg","outfit-2.jpg","outfit-3.jpg","outfit-4.jpg","outfit-5.jpg"],
    top:      ["top-1.jpg","top-2.jpg","top-3.jpg","top-4.jpg","top-5.jpg","top-6.jpg","top-7.jpg","top-8.jpg","top-9.jpg","top-10.jpg",
               "top-11.jpg","top-12.jpg","top-13.jpg","top-14.jpg","top-15.jpg","top-16.jpg","top-17.jpg","top-18.jpg","top-19.jpg","top-20.jpg",
               "top-21.jpg","top-22.jpg","top-23.jpg","top-24.jpg","top-25.jpg","top-27.jpg","top-29.jpg","top-30.jpg",
               "top-31.jpg","top-32.jpg","top-33.jpg","top-34.jpg","top-35.jpg","top-36.jpg","top-37.jpg","top-38.jpg","top-39.jpg"],
    pants:    ["pants-1.jpg","pants-2.jpg","pants-3.jpg","pants-4.jpg","pants-5.jpg","pants-6.jpg","pants-7.jpg","pants-8.jpg","pants-9.jpg","pants-10.jpg",
               "pants-11.jpg","pants-12.jpg","pants-13.jpg","pants-14.jpg","pants-15.jpg","pants-16.jpg","pants-17.jpg","pants-18.jpg","pants-19.jpg","pants-20.jpg",
               "pants-21.jpg","pants-22.jpg","pants-23.jpg","pants-24.jpg","pants-25.jpg","pants-26.jpg","pants-27.jpg","pants-28.jpg","pants-29.jpg","pants-30.jpg",
               "pants-31.jpg","pants-32.jpg","pants-33.jpg","pants-34.jpg","pants-35.jpg","pants-36.jpg","pants-37.jpg","pants-38.jpg","pants-39.jpg","pants-40.jpg"],
    outer:    ["outer-1.jpg","outer-2.jpg","outer-3.jpg","outer-4.jpg","outer-6.jpg","outer-7.jpg","outer-8.jpg","outer-9.jpg","outer-10.jpg",
               "outer-11.jpg","outer-12.jpg","outer-15.jpg","outer-16.jpg","outer-17.jpg","outer-18.jpg","outer-19.jpg","outer-20.jpg",
               "outer-21.jpg","outer-22.jpg","outer-23.jpg","outer-24.jpg","outer-25.jpg","outer-26.jpg","outer-27.jpg","outer-28.jpg","outer-29.jpg","outer-30.jpg",
               "outer-31.jpg","outer-32.jpg","outer-33.jpg","outer-34.jpg","outer-35.jpg","outer-36.jpg"]
  };
  const tags = {
    casual:   { top:[1,2,3,4,33],    pants:[1,2,3,4,5],   outer:[1,2,3,6,37]   },
    formal:   { top:[32,34,35,36,37],    pants:[36,37,38,39,40],   outer:[31,32,33,34,35]   },
    avant:    { top:[6,7,8],      pants:[6,7,8,9,10],   outer:[7,8]   },
    street:   { top:[9,10,11,12,13],     pants:[11,12,13,14,15],   outer:[36,9,10,11,12]   },
    minimal:  { top:[5,14,15,38,39],    pants:[16,17,18,19,20],  outer:[4,15,16]    },
    japanese: { top:[16,17,18,19,20],    pants:[21,22,23,24,25], outer:[18,17,19,21,22]   },
  };
  const works = [];
  Object.entries(folders).forEach(([folder, files]) => files.forEach((file, i) => {
    const isStyle = folder in styles;
    const num = Number(file.match(/\d+/)[0]);   // 檔名裡的數字
    const tagged = Object.keys(tags).find(k => tags[k][folder]?.includes(num));
    const style = isStyle ? folder : tagged || null;
    const type = isStyle ? "outfit" : folder;
    works.push({style, type, file:`${folder}/${file}`, n:num, first:i === 0, last:i === files.length - 1});
  }));
  const $ = id => document.getElementById(id);

  document.head.insertAdjacentHTML("beforeend", `<style>
    #caseGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:24px}
    #caseGrid figure{margin:0}
    #caseGrid img{width:100%;aspect-ratio:3/4;object-fit:cover}
  </style>`);

  const fix = {上衣:"type=top",褲子:"type=pants",外套:"type=outer",套裝作品:"type=suit",整體穿搭:"type=outfit",精選作品:"show=featured",最新作品:"show=latest"};
  document.querySelectorAll("header .mega-menu a").forEach(a => {
    const p = fix[a.textContent.trim()];
    if (p) a.href = "gallery.html?" + p;
  });

  const q = new URLSearchParams(location.search);
  let style = styles[q.get("style")] ? q.get("style") : "all";
  let show = ["featured","latest"].includes(q.get("show")) ? q.get("show") : "all";
  $("typeFilter").innerHTML = '<option value="all">全部類型</option>' +
    Object.entries(types).map(([v,t]) => `<option value="${v}">${t}</option>`).join("");
  if (types[q.get("type")]) $("typeFilter").value = q.get("type");
  $("styleFilter").innerHTML = [["all",["全部"]], ...Object.entries(styles)]
    .map(([v,s]) => `<button class="tab-btn" data-style="${v}">${s[0]}</button>`).join("");

  function render() {
    const type = $("typeFilter").value;
    const list = works.filter(w =>
      (style === "all" || w.style === style) &&
      (type === "all" || w.type === type) &&
      (show !== "featured" || w.first) &&   // 精選：每個資料夾第 1 張
      (show !== "latest" || w.last));       // 最新：每個資料夾最後 1 張
    document.querySelectorAll("#styleFilter button").forEach(b => b.classList.toggle("active", b.dataset.style === style));
    document.querySelectorAll("#showFilter button").forEach(b => b.classList.toggle("active", b.dataset.show === show));
    $("styleIntro").innerHTML = style === "all" ? "" : `<h2>${styles[style][0]}</h2><p>${styles[style][1]}</p>`;
    $("resultCount").textContent = `共 ${list.length} 件設計示例`;
    $("emptyMsg").hidden = list.length > 0;
    $("caseGrid").innerHTML = list.map(w => {
      const name = w.style ? styles[w.style][0] : types[w.type];
      return `<figure><img src="images/gallery/${w.file}" alt="找不到 images/gallery/${w.file}"><figcaption><h3>${name} ${w.n}</h3></figcaption></figure>`;
    }).join("");
  }

  $("styleFilter").onclick = e => { if (e.target.dataset.style) { style = e.target.dataset.style; render(); } };
  $("showFilter").onclick = e => { if (e.target.dataset.show) { show = e.target.dataset.show; render(); } };
  $("typeFilter").onchange = render;
  render();
})();
