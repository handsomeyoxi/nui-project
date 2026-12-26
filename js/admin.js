// 管理者布料及庫存管理（admin.html）　負責人：陳
// 資料來源：mock-data.js 的 FABRICS（之後由乙班改為後端資料）

const LOW_STOCK = 20;     // 庫存低於這個數字標紅提醒
const MAX_EXTRA = 5000;   // 追加費用上限，避免輸入錯誤
let selectedCode = null;

// 產生布料卡片
function renderCards() {
  const grid = document.getElementById("fabricGrid");
  grid.innerHTML = FABRICS.map(function (f) {
    const low = f.stock < LOW_STOCK;
    return '<button type="button" class="fabric-card' + (f.code === selectedCode ? " selected" : "") + '" data-code="' + f.code + '">' +
      fabricPhoto(f) +
      '<div class="info">' +
        "<h3>" + f.name + "<small>" + f.en + "</small></h3>" +
        '<div class="meta">' +
          "<span>加價 " + formatPrice(f.extra) + "</span>" +
          '<span class="' + (low ? "stock-low" : "") + '">庫存 ' + f.stock + (low ? "（偏低）" : "") + "</span>" +
        "</div>" +
      "</div>" +
    "</button>";
  }).join("");

  grid.querySelectorAll(".fabric-card").forEach(function (card) {
    card.addEventListener("click", function () {
      selectFabric(card.dataset.code);
    });
  });
}

// 選擇布料，把目前數值帶入編輯區
function selectFabric(code) {
  selectedCode = code;
  const f = FABRICS.find(function (x) { return x.code === code; });

  document.getElementById("editEmpty").hidden = true;
  document.getElementById("editFields").hidden = false;
  const swatch = document.getElementById("editSwatch");
  swatch.style.background = f.color + ' url("images/fabrics/' + f.code + '.jpg") center / cover';
  document.getElementById("editName").textContent = f.name + "　" + f.en;
  document.getElementById("editCode").textContent = "代號：" + f.code;
  document.getElementById("extraInput").value = f.extra;
  document.getElementById("stockInput").value = f.stock;
  clearErrors();
  renderCards();

  // 手機版編輯區在下方，選完自動捲過去
  if (window.innerWidth <= 1000) {
    document.getElementById("editForm").scrollIntoView({ behavior: "smooth" });
  }
}

function clearErrors() {
  ["extra", "stock"].forEach(function (k) {
    document.getElementById(k + "Input").classList.remove("invalid");
    document.getElementById(k + "Error").textContent = "";
  });
}

function setError(key, msg) {
  document.getElementById(key + "Input").classList.add("invalid");
  document.getElementById(key + "Error").textContent = msg;
}

// 數值檢查：回傳 true 代表通過
function validate(extraText, stockText) {
  clearErrors();
  let ok = true;
  const extra = Number(extraText);
  const stock = Number(stockText);

  if (extraText.trim() === "" || isNaN(extra)) {
    setError("extra", "請輸入追加費用");
    ok = false;
  } else if (extra < 0) {
    setError("extra", "追加費用不能是負數");
    ok = false;
  } else if (extra > MAX_EXTRA) {
    setError("extra", "追加費用不能超過 " + formatPrice(MAX_EXTRA));
    ok = false;
  } else if (!Number.isInteger(extra)) {
    setError("extra", "請輸入整數金額");
    ok = false;
  }

  if (stockText.trim() === "" || isNaN(stock)) {
    setError("stock", "請輸入庫存數量");
    ok = false;
  } else if (stock < 0) {
    setError("stock", "庫存不能是負數");
    ok = false;
  } else if (!Number.isInteger(stock)) {
    setError("stock", "庫存必須是整數");
    ok = false;
  }
  return ok;
}

function saveFabric(e) {
  e.preventDefault();
  if (!selectedCode) return;

  const extraText = document.getElementById("extraInput").value;
  const stockText = document.getElementById("stockInput").value;
  if (!validate(extraText, stockText)) {
    showToast("儲存失敗，請檢查欄位", "error");
    return;
  }

  const f = FABRICS.find(function (x) { return x.code === selectedCode; });
  if (f.extra === Number(extraText) && f.stock === Number(stockText)) {
    showToast("數值沒有變更", "error");
    return;
  }

  f.extra = Number(extraText);   // 乙班：這裡改為送出到後端更新
  f.stock = Number(stockText);
  renderCards();
  showToast(f.name + " 已更新");
}

document.addEventListener("DOMContentLoaded", function () {
  renderCards();
  document.getElementById("editForm").addEventListener("submit", saveFabric);

  document.getElementById("resetBtn").addEventListener("click", function () {
    if (selectedCode) selectFabric(selectedCode);
  });

  // 庫存 ＋／− 按鈕
  document.querySelectorAll(".step-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const input = document.getElementById("stockInput");
      const next = (Number(input.value) || 0) + Number(btn.dataset.step);
      input.value = Math.max(0, next);
    });
  });
});
