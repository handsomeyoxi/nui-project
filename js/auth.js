// 會員登入狀態（前端模擬）　負責人：陳
// AI 輔助說明：本檔由 Claude 協助撰寫，經組員測試與調整。
// 規則：瀏覽、客製化、購物車不用登入；結帳與會員中心必須先登入，登入後自動回到原本的頁面。
// 乙班：接上後端後，登入狀態改由 JSP session 判斷（checkout.jsp、account.jsp 未登入時導向 login），本檔的 sessionStorage 模擬即可移除。
(function () {
  const KEY = "nui.member.demo";

  function currentPage() {
    return (location.pathname.split("/").pop() || "index.html") + location.search;
  }

  // 只接受站內頁面，避免 next 參數被導到外部網址
  function safeNext(next) {
    return /^[a-z0-9_-]+\.html(\?[^#]*)?$/i.test(next || "") ? next : "";
  }

  const NUIAuth = {
    get: function () {
      try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; }
    },
    login: function (email) {
      // 會員以 Email 登入；示範用：admin@nui.com 視為管理員
      const user = { email: email, role: email.toLowerCase() === "admin@nui.com" ? "admin" : "member" };
      sessionStorage.setItem(KEY, JSON.stringify(user));
      return user;
    },
    logout: function () {
      sessionStorage.removeItem(KEY);
    },
    loginUrl: function (next) {
      return "login.html?reason=login&next=" + encodeURIComponent(next);
    },
    // 登入後要回去的頁面
    nextPage: function (user) {
      const next = safeNext(new URLSearchParams(location.search).get("next"));
      if (next) return next;
      return user && user.role === "admin" ? "orders.html" : "account.html";
    },
    // 沒登入就導到登入頁，登入後回到這一頁
    require: function (next) {
      if (this.get()) return true;
      location.replace(this.loginUrl(next || currentPage()));
      return false;
    }
  };
  window.NUIAuth = NUIAuth;

  document.addEventListener("DOMContentLoaded", function () {
    const user = NUIAuth.get();

    // 右上角：已登入時把「登入／註冊」換成「會員中心／登出」
    const box = document.querySelector(".nav_action");
    if (box && user) {
      const admin = user.role === "admin";
      box.innerHTML =
        '<a href="' + (admin ? "orders.html" : "account.html") + '">' + (admin ? "管理後台" : "會員中心") + "</a>" +
        '<a href="index.html" id="logout-link">登出</a>';
      document.getElementById("logout-link").addEventListener("click", function () {
        NUIAuth.logout();
      });
    }

    // 購物車「直接去結帳」：沒登入先導到登入頁，登入後回到結帳頁
    const checkoutLink = document.getElementById("checkout-link");
    if (checkoutLink) {
      checkoutLink.addEventListener("click", function (event) {
        if (!NUIAuth.get()) {
          event.preventDefault();
          location.href = NUIAuth.loginUrl("checkout.html");
        }
      });
    }
  });
})();
