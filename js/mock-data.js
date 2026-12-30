// 共用假資料：乙班接上資料庫前先用這份
// 修改欄位名稱前請先在群組說，乙班會依這裡的欄位對資料庫

// 五階段狀態：狀態代碼 1～5（1＝已接收委託 … 5＝已完成），與 account.html 和交接文件一致
const ORDER_STATUS = ["已接收委託", "設計確認完成", "製作中", "已出貨", "已完成"];

// 狀態代碼 → 狀態名稱，例如 statusName(3) → "製作中"
function statusName(code) {
  return ORDER_STATUS[code - 1];
}

// 六種布料（代號固定，跨頁連結用 materials.html#代號）
// extra：追加費用（NT$）；stock：庫存（單位）
// 加價與 customize.html 一致
const FABRICS = [
  { code: "cotton",    name: "棉",       en: "Cotton",    extra: 0,    stock: 120, color: "#ece6d6" },
  { code: "linen",     name: "亞麻",     en: "Linen",     extra: 300,  stock: 64,  color: "#cdbf9f" },
  { code: "wool",      name: "羊毛",     en: "Wool",      extra: 600,  stock: 38,  color: "#4a4a4c" },
  { code: "silk",      name: "絲綢",     en: "Silk",      extra: 1000, stock: 15,  color: "#d9bfa0" },
  { code: "polyester", name: "聚酯纖維", en: "Polyester", extra: 0,    stock: 90,  color: "#5d6470" },
  { code: "denim",     name: "牛仔布",   en: "Denim",     extra: 200,  stock: 52,  color: "#2f4466" }
];

// 六種風格（跨頁連結用 gallery.html?style=代號）
const STYLES = [
  { code: "casual",   name: "休閒" },
  { code: "formal",   name: "正式" },
  { code: "avant",    name: "前衛" },
  { code: "street",   name: "街頭" },
  { code: "minimal",  name: "極簡" },
  { code: "japanese", name: "和風" }
];

// 委託訂單（示意資料）
// status：狀態代碼 1～5；fabric：FABRICS 的 code
const ORDERS = [
  {
    id: 1004, member: "User04", date: "2026-12-18 14:20",
    type: "Coat", fabric: "wool", sizeMode: "自訂尺寸",
    sizes: { 肩寬: 46, 胸圍: 100, 衣長: 98, 袖長: 63 },
    note: "長版大衣，希望領子可以立起來，整體偏俐落。",
    fabricUsage: 4, basePrice: 2500, fabricExtra: 600,
    image: "images/orders/1004.jpg",
    recipient: "王小明", address: "320 桃園市中壢區中北路 200 號",
    payment: "信用卡支付", status: 1
  },
  {
    id: 1003, member: "User03", date: "2026-12-16 17:00",
    type: "Jacket", fabric: "wool", sizeMode: "自訂尺寸",
    sizes: { 肩寬: 45, 胸圍: 96, 衣長: 75, 袖長: 62 },
    note: "希望採用不對稱剪裁，袖口稍微加寬，整體呈現簡約風格。",
    fabricUsage: 3, basePrice: 1800, fabricExtra: 600,
    image: "images/orders/1003.jpg",
    recipient: "陳怡君", address: "106 台北市大安區復興南路一段 1 號",
    payment: "貨到付款", status: 1
  },
  {
    id: 1002, member: "User02", date: "2026-12-12 10:45",
    type: "Set-up", fabric: "linen", sizeMode: "標準尺寸 M",
    sizes: null,
    note: "上衣跟褲子要同色系，夏天穿的輕便套裝。",
    fabricUsage: 5, basePrice: 3000, fabricExtra: 300,
    image: "images/orders/1002.jpg",
    recipient: "林志豪", address: "700 台南市中西區民生路二段 10 號",
    payment: "超商付款", status: 3
  },
  {
    id: 1001, member: "User01", date: "2026-12-05 09:30",
    type: "Shirt", fabric: "cotton", sizeMode: "標準尺寸 L",
    sizes: null,
    note: "簡單的白襯衫，口袋拿掉。",
    fabricUsage: 2, basePrice: 800, fabricExtra: 0,
    image: "images/orders/1001.jpg",
    recipient: "張雅婷", address: "300 新竹市東區光復路二段 101 號",
    payment: "貨到付款", status: 5
  }
];
