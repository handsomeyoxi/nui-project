// 委託訂單暫存（前端模擬資料庫）　負責人：陳
// AI 協助：本檔由 Claude 協助撰寫，陳宥希檢查並測試。
// 結帳送出時把委託存進瀏覽器 localStorage，管理員的訂單管理（orders.html）
// 與會員中心（account.html）都從這裡讀，所以剛下的單兩邊都看得到。
// 限制：資料只存在同一台電腦的同一個瀏覽器。
// 乙班：add() 改成把訂單送到 JSP 寫入資料庫，list()／forMember() 改成查詢資料庫，
//       setStatus() 改成更新資料庫的狀態欄位。
(function () {
  const KEY = "nui.orders.demo";
  const REVIEW_KEY = "nui.reviews.demo";
  const FIRST_ID = 1005;   // 示範訂單用到 #1004，新訂單從 #1005 開始

  const FABRIC_NAMES = {
    cotton: "棉", linen: "亞麻", wool: "羊毛",
    silk: "絲綢", polyester: "聚酯纖維", denim: "牛仔布"
  };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }

  function write(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function now() {
    const d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  const NUIOrders = {
    // 新的在前面
    list: function () {
      return read().sort(function (a, b) { return b.id - a.id; });
    },

    // item：購物車裡的設計；form：結帳表單的收件資料；user：登入的會員
    add: function (item, form, user) {
      const list = read();
      const lastId = list.reduce(function (max, o) { return Math.max(max, o.id); }, FIRST_ID - 1);
      const custom = item.fit === "custom";
      const order = {
        id: lastId + 1,
        member: user ? user.name : "訪客",
        memberEmail: user ? user.email : "",
        date: now(),
        type: item.clothing,
        fabric: String(item.fabric || "").toLowerCase(),
        sizeMode: custom ? "自訂尺寸" : "標準尺寸 " + item.fit,
        sizes: custom && item.measurements && Object.keys(item.measurements).length ? item.measurements : null,
        note: item.notes || "",
        fabricUsage: null,
        basePrice: Number(item.basePrice) || 0,
        fabricExtra: Number(item.fabricPrice) || 0,
        image: item.image || "",
        recipient: form.receiver,
        address: form.address,
        payment: form.payment,
        status: 1,
        saved: true
      };
      list.push(order);
      try {
        write(list);
      } catch (e) {
        // 上傳的設計圖太大、超過瀏覽器容量時，不存圖片，訂單照樣成立
        order.image = "";
        write(list);
      }
      return order;
    },

    setStatus: function (id, status) {
      const list = read();
      const order = list.find(function (o) { return o.id === id; });
      if (!order) return false;
      order.status = status;
      write(list);
      return true;
    },

    // 會員中心的評論：依「會員 Email + 訂單編號」存起來，重新整理或重新登入都還在
    // 乙班：改成寫入資料庫的評論資料表
    getReview: function (email, orderId) {
      try { return (JSON.parse(localStorage.getItem(REVIEW_KEY)) || {})[email + ":" + orderId] || null; }
      catch (e) { return null; }
    },

    saveReview: function (email, orderId, review) {
      let all = {};
      try { all = JSON.parse(localStorage.getItem(REVIEW_KEY)) || {}; } catch (e) { all = {}; }
      all[email + ":" + orderId] = review;
      try { localStorage.setItem(REVIEW_KEY, JSON.stringify(all)); return true; } catch (e) { return false; }
    },

    // 給會員中心「歷史消費」用的格式
    forMember: function (email) {
      return NUIOrders.list().filter(function (o) {
        return o.memberEmail && o.memberEmail === email;
      }).map(function (o) {
        return {
          id: o.id,
          product: o.type,
          fabric: FABRIC_NAMES[o.fabric] || o.fabric,
          style: "客製設計",
          size: o.sizeMode,
          date: o.date.slice(0, 10).replace(/-/g, "/"),
          unitPrice: o.basePrice + o.fabricExtra,
          quantity: 1,
          status: o.status,
          photo: o.image,
          photoAlt: o.type + " 設計圖"
        };
      });
    }
  };

  window.NUIOrders = NUIOrders;
})();
