// 管理者委託及訂單管理（orders.html）　負責人：陳
// 資料來源：mock-data.js 的 ORDERS、FABRICS、ORDER_STATUS（之後由乙班改為後端資料）

// 陳：結帳新增的委託（order-store.js）排在前面，後面接示範訂單
const ALL_ORDERS = (window.NUIOrders ? NUIOrders.list() : []).concat(ORDERS);

let currentFilter = "all";   // 目前的狀態篩選："all" 或狀態代碼 1～5
let currentOrder = null;     // 目前打開的訂單

// 依代號找布料
function getFabric(code) {
  return FABRICS.find(function (f) { return f.code === code; });
}

// 訂單總金額 = 基本價格 + 布料加價
function getTotal(order) {
  return order.basePrice + order.fabricExtra;
}

// 狀態標籤 HTML
function statusBadge(status) {
  return '<span class="status-badge s' + status + '">' + statusName(status) + "</span>";
}

// ---------- 列表 ----------

// 產生狀態篩選按鈕
function renderFilters() {
  const box = document.getElementById("statusFilter");
  let html = '<button class="tab-btn active" data-filter="all">全部</button>';
  ORDER_STATUS.forEach(function (name, i) {
    html += '<button class="tab-btn" data-filter="' + (i + 1) + '">' + name + "</button>";
  });
  box.innerHTML = html;

  box.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      box.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderList();
    });
  });
}

// 依篩選與搜尋條件產生訂單列表
function renderList() {
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const tbody = document.getElementById("orderTableBody");

  const list = ALL_ORDERS.filter(function (o) {
    const matchStatus = currentFilter === "all" || o.status === Number(currentFilter);
    const matchKeyword = keyword === "" ||
      String(o.id).includes(keyword) ||
      o.member.toLowerCase().includes(keyword);
    return matchStatus && matchKeyword;
  });

  tbody.innerHTML = list.map(function (o) {
    return '<tr data-id="' + o.id + '">' +
      "<td>#" + o.id + "</td>" +
      "<td>" + o.member + "</td>" +
      "<td>" + o.type + "</td>" +
      "<td>" + formatPrice(getTotal(o)) + "</td>" +
      "<td>" + statusBadge(o.status) + "</td>" +
      "<td>" + o.date.slice(0, 10) + "</td>" +
      '<td><button class="btn btn-outline btn-sm">查看詳情</button></td>' +
      "</tr>";
  }).join("");

  document.getElementById("emptyMsg").hidden = list.length > 0;

  // 點整列都能打開詳情
  tbody.querySelectorAll("tr").forEach(function (row) {
    row.addEventListener("click", function () {
      openDetail(Number(row.dataset.id));
    });
  });
}

// ---------- 詳情 ----------

function openDetail(id) {
  currentOrder = ALL_ORDERS.find(function (o) { return o.id === id; });
  if (!currentOrder) return;
  const o = currentOrder;
  const fabric = getFabric(o.fabric) || { en: o.fabric, name: "", color: "#ddd" };

  document.getElementById("crumbId").textContent = "#" + o.id;
  document.getElementById("detailTitle").textContent = "訂單 #" + o.id;
  document.getElementById("detailDate").textContent = "委託時間 " + o.date + "　會員 " + o.member;

  // 參考圖：圖片讀不到時顯示布料色的佔位塊
  const refBox = document.getElementById("refImage");
  const img = new Image();
  img.alt = "客戶參考圖";
  img.onerror = function () {
    refBox.innerHTML = '<div class="placeholder" style="background:' + fabric.color + '">參考圖尚未提供</div>';
  };
  img.src = o.image;
  refBox.innerHTML = "";
  refBox.appendChild(img);

  // 服裝規格
  document.getElementById("specList").innerHTML =
    "<div><dt>服裝類型</dt><dd>" + o.type + "</dd></div>" +
    "<div><dt>布料</dt><dd>" + fabric.en + "　" + fabric.name + "</dd></div>" +
    "<div><dt>尺寸方式</dt><dd>" + o.sizeMode + "</dd></div>" +
    "<div><dt>布料使用量</dt><dd>" + (o.fabricUsage == null ? "待設計師評估" : o.fabricUsage + " 單位") + "</dd></div>";

  // 尺寸表（標準尺寸沒有細項就不顯示）
  const sizeTable = document.getElementById("sizeTable");
  if (o.sizes) {
    sizeTable.innerHTML = Object.keys(o.sizes).map(function (k) {
      return "<tr><td>" + k + "</td><td>" + o.sizes[k] + " cm</td></tr>";
    }).join("");
    sizeTable.hidden = false;
  } else {
    sizeTable.hidden = true;
  }

  document.getElementById("detailNote").textContent = o.note || "（無）";

  // 配送與付款
  document.getElementById("shipList").innerHTML =
    "<div><dt>收件人</dt><dd>" + o.recipient + "</dd></div>" +
    "<div><dt>付款方式</dt><dd>" + o.payment + "</dd></div>" +
    '<div class="full"><dt>配送地址</dt><dd>' + o.address + "</dd></div>";

  // 金額
  document.getElementById("basePrice").textContent = formatPrice(o.basePrice);
  document.getElementById("fabricExtra").textContent = formatPrice(o.fabricExtra);
  document.getElementById("fabricUsage").textContent = o.fabricUsage == null ? "待評估" : o.fabricUsage + " 單位";
  document.getElementById("totalPrice").textContent = formatPrice(getTotal(o));

  switchTab("specTab");
  renderStatus();

  document.getElementById("listView").hidden = true;
  document.getElementById("detailView").hidden = false;
  window.scrollTo(0, 0);
}

function closeDetail() {
  document.getElementById("detailView").hidden = true;
  document.getElementById("listView").hidden = false;
  renderList();
}

// 詳情頁籤切換
function switchTab(tabId) {
  document.querySelectorAll("#detailView .tab-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll("#detailView .tab-panel").forEach(function (panel) {
    panel.hidden = panel.id !== tabId;
  });
}

// ---------- 狀態 ----------

// 五階段時間軸、標籤和下拉選單
function renderStatus() {
  const s = currentOrder.status;

  document.getElementById("statusSteps").innerHTML = ORDER_STATUS.map(function (name, i) {
    let cls = "";
    if (i + 1 < s) cls = "done";
    if (i + 1 === s) cls = "current";
    return '<li class="' + cls + '">' + name + "</li>";
  }).join("");

  const badge = document.getElementById("detailBadge");
  badge.className = "status-badge s" + s;
  badge.textContent = statusName(s);

  document.getElementById("statusSelect").innerHTML = ORDER_STATUS.map(function (name, i) {
    return '<option value="' + (i + 1) + '"' + (i + 1 === s ? " selected" : "") + ">" + name + "</option>";
  }).join("");
}

function saveStatus() {
  const newStatus = Number(document.getElementById("statusSelect").value);

  if (newStatus === currentOrder.status) {
    showToast("狀態沒有變更", "error");
    return;
  }
  // 不允許往回改到更早的階段，避免誤操作
  if (newStatus < currentOrder.status) {
    const ok = confirm("要把狀態改回「" + statusName(newStatus) + "」嗎？");
    if (!ok) {
      renderStatus();
      return;
    }
  }

  currentOrder.status = newStatus;   // 乙班：這裡改為送出到後端更新
  if (currentOrder.saved && window.NUIOrders) NUIOrders.setStatus(currentOrder.id, newStatus);
  renderStatus();
  showToast("訂單 #" + currentOrder.id + " 已更新為「" + statusName(newStatus) + "」");
}

// ---------- 初始化 ----------

document.addEventListener("DOMContentLoaded", function () {
  renderFilters();
  renderList();

  document.getElementById("searchInput").addEventListener("input", renderList);
  document.getElementById("backBtn").addEventListener("click", closeDetail);
  document.getElementById("saveStatusBtn").addEventListener("click", saveStatus);
  document.querySelectorAll("#detailView .tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { switchTab(btn.dataset.tab); });
  });

  // 支援 orders.html?id=1003 直接打開詳情
  const id = new URLSearchParams(location.search).get("id");
  if (id) openDetail(Number(id));
});
