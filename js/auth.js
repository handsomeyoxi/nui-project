// 會員註冊與登入（前端模擬）　負責人：陳
// AI 輔助說明：本檔由 Claude 協助撰寫，經組員測試與調整。
// 規則：瀏覽、客製化、購物車不用登入；結帳與會員中心必須先登入，登入後自動回到原本的頁面。
//       只有註冊過的 Email 才能登入，密碼錯誤或尚未註冊都會提示。
// 示範帳號：demo@nui.com / demo1234（一般會員，有示範訂單）、admin@nui.com / admin1234（管理員）
// 乙班：接上後端後，註冊資料改存資料庫、登入由 JSP 驗證帳密並建立 session，
//       本檔用 localStorage 模擬的會員資料與 sessionStorage 登入狀態即可移除。
(function () {
  const SESSION_KEY = "nui.member.demo";     // 目前登入的會員（關閉瀏覽器即登出）
  const MEMBERS_KEY = "nui.members.demo";    // 已註冊的會員（示範用，存在這台瀏覽器）

  const DEMO_MEMBERS = [
    { email: "demo@nui.com", password: "demo1234", memberId: "NUI0008", name: "林以安", role: "member", demo: true },
    { email: "admin@nui.com", password: "admin1234", memberId: "NUI0001", name: "管理員", role: "admin", demo: true }
  ];

  const ADMIN_PAGES = ["orders.html", "admin.html"];   // 管理後台，只有管理員能進

  function isAdminPage(page) {
    return ADMIN_PAGES.indexOf(String(page || "").split("?")[0]) !== -1;
  }

  function currentPage() {
    return (location.pathname.split("/").pop() || "index.html") + location.search;
  }

  // 只接受站內頁面，避免 next 參數被導到外部網址
  function safeNext(next) {
    return /^[a-z0-9_-]+\.html(\?[^#]*)?$/i.test(next || "") ? next : "";
  }

  function readMembers() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(MEMBERS_KEY)) || []; } catch (e) { list = []; }
    DEMO_MEMBERS.forEach(function (d) {
      if (!list.some(function (m) { return m.email === d.email; })) list.push(d);
    });
    return list;
  }

  function saveMembers(list) {
    try { localStorage.setItem(MEMBERS_KEY, JSON.stringify(list)); } catch (e) { /* 無法儲存時只在本頁有效 */ }
  }

  function findMember(email) {
    return readMembers().find(function (m) { return m.email === email.toLowerCase(); });
  }

  // 存進登入狀態的資料不含密碼
  function startSession(m) {
    const user = { email: m.email, memberId: m.memberId, name: m.name, role: m.role, demo: !!m.demo };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  }

  const NUIAuth = {
    get: function () {
      try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
    },

    // 註冊：Email 不可重複；成功後不自動登入，請會員到登入頁用新帳號登入
    register: function (email, password) {
      email = email.trim().toLowerCase();
      if (findMember(email)) return { ok: false, message: "這個 Email 已經註冊過了，請直接登入。" };
      const list = readMembers();
      const member = {
        email: email,
        password: password,                                   // 示範用；正式版由後端加密儲存
        memberId: "NUI" + String(list.length + 9).padStart(4, "0"),
        name: email.split("@")[0],
        role: "member"
      };
      list.push(member);
      saveMembers(list);
      return { ok: true, email: email };
    },

    // 登入：必須是註冊過的 Email，且密碼正確
    login: function (email, password) {
      const member = findMember(email.trim());
      if (!member) return { ok: false, message: "這個 Email 尚未註冊，請先免費註冊。" };
      if (member.password !== password) return { ok: false, message: "密碼錯誤，請再試一次。" };
      return { ok: true, user: startSession(member) };
    },

    // 會員中心「儲存變更」：把姓名、身高、體重、偏好存進這位會員的資料，下次登入還在
    // 乙班：改成送到 JSP 更新資料庫的會員資料
    saveProfile: function (profile) {
      const user = NUIAuth.get();
      if (!user) return false;
      const list = readMembers();
      const member = list.find(function (m) { return m.email === user.email; });
      if (!member) return false;
      member.profile = profile;
      if (profile.displayName) member.name = profile.displayName;
      saveMembers(list);
      startSession(member);   // 右上角和會員中心的名字跟著更新
      return true;
    },

    logout: function () {
      sessionStorage.removeItem(SESSION_KEY);
    },
    loginUrl: function (next) {
      return "login.html?reason=login&next=" + encodeURIComponent(next);
    },
    // 登入後要回去的頁面
    nextPage: function (user) {
      const next = safeNext(new URLSearchParams(location.search).get("next"));
      // 一般會員不會被送進管理後台
      if (next && !(isAdminPage(next) && !(user && user.role === "admin"))) return next;
      return user && user.role === "admin" ? "orders.html" : "account.html";
    },
    // 管理後台用：沒登入先到登入頁；登入的是一般會員就導回首頁
    // 乙班：改成由 JSP 檢查 session 裡的會員身分，不是管理員就拒絕
    requireAdmin: function (next) {
      const user = this.get();
      if (!user) {
        location.replace("login.html?reason=admin&next=" + encodeURIComponent(next || currentPage()));
        return false;
      }
      if (user.role !== "admin") {
        alert("此頁面僅限管理員使用。");
        location.replace("index.html");
        return false;
      }
      return true;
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

    if (box) {
      box.insertAdjacentHTML("afterbegin",
        '<a href="cart.html" class="cart-link" aria-label="購物車" title="購物車">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
               'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>' +
            '<path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/>' +
          '</svg>' +
        '</a>');
    }
    
    // 會員中心：顯示目前登入會員的編號與姓名
    const memberId = document.getElementById("member-id");
    if (memberId && user) {
      memberId.textContent = user.memberId;
      const form = document.getElementById("profile-form");
      const setField = function (name, value) {
        const field = form && form.querySelector('[name="' + name + '"]');
        if (!field) return;
        field.value = value;
        if (field.tagName === "INPUT") field.defaultValue = value;
        else Array.from(field.options).forEach(function (o) { o.defaultSelected = o.selected; });
      };
      setField("displayName", user.name);
      const saved = (findMember(user.email) || {}).profile;
      if (saved) {
        // 有存過個人資料：帶入上次儲存的內容
        ["height", "weight", "fabric", "style"].forEach(function (n) { setField(n, saved[n] || ""); });
      } else if (!user.demo) {
        // 新註冊的會員：身高、體重、偏好還沒填，不顯示示範資料
        ["height", "weight", "fabric", "style"].forEach(function (n) { setField(n, ""); });
      }
      const type = document.querySelector(".member-type");
      if (type && user.role === "admin") type.textContent = "管理員";
    }

    // 管理後台左側的「登出」：真的登出再回到登入頁
    const adminLogout = document.getElementById("admin-logout");
    if (adminLogout) {
      adminLogout.addEventListener("click", function () { NUIAuth.logout(); });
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
