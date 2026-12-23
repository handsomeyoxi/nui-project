// 專人設計諮詢（consultation.html）　負責人：陳

// 準備清單：勾選時更新進度條
function updateProgress() {
  const boxes = document.querySelectorAll("#prepList input[type=checkbox]");
  const checked = document.querySelectorAll("#prepList input[type=checkbox]:checked").length;

  document.getElementById("prepCount").textContent = checked;
  document.getElementById("prepTotal").textContent = boxes.length;
  document.getElementById("prepBar").style.width = (checked / boxes.length * 100) + "%";

  boxes.forEach(function (box) {
    box.closest("li").classList.toggle("checked", box.checked);
  });

  if (checked === boxes.length) {
    showToast("都準備好了！可以聯絡設計師囉");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#prepList input[type=checkbox]").forEach(function (box) {
    box.addEventListener("change", updateProgress);
  });
  updateProgress();
});
