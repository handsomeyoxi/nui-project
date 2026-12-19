// 共用假資料：乙班接上資料庫前先用這份
// 修改欄位名稱前請先在群組說，乙班會依這裡的欄位對資料庫

// 五階段狀態
const ORDER_STATUS = ["已接收委託", "設計確認完成", "製作中", "已出貨", "已完成"];

// 六種布料（代號固定，跨頁連結用 materials.html#代號）
const FABRICS = [
  { code: "cotton",    name: "棉",       extra: 0,    stock: 0 },
  { code: "linen",     name: "亞麻",     extra: 300,  stock: 0 },
  { code: "wool",      name: "羊毛",     extra: 600,  stock: 0 },
  { code: "silk",      name: "絲綢",     extra: 1000, stock: 0 },
  { code: "polyester", name: "聚酯纖維", extra: 0,    stock: 0 },
  { code: "denim",     name: "牛仔布",   extra: 0,    stock: 0 }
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
const ORDERS = [];
