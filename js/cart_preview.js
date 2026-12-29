// AI 輔助說明：ChatGPT 協助把三個頁面的示範資料與價格計算集中在這個檔案。
// 純前端預覽使用同一個分頁的 sessionStorage。接上 JSP 時停用預覽，資料與價格由後端處理。
const previewOnly = true;
const cartDemo = {
    key: "nui.cart.demo.v1",
    fabrics: {
        wool:       { name: "羊毛", extra: 600 },
        linen:      { name: "亞麻", extra: 300 },
        denim:      { name: "牛仔布", extra: 200 },
        cotton:     { name: "棉", extra: 0 },
        silk:       { name: "絲綢", extra: 1000 },
        polyester:  { name: "聚酯纖維", extra: 0 }
    },
    sample: {
        fabric: "wool", fit: "custom",
        shoulder: 45, chest: 96, lengthCm: 75, sleeve: 62,
        notes: "希望採用不對稱剪裁，袖口稍微加寬，整體呈現簡約風格。"
    },

    // 初次開啟時帶入夾克範例。清除、下訂後不會因為重整又自動加回。
    read() {
        try {
            const saved = JSON.parse(sessionStorage.getItem(this.key));
            if (saved && "item" in saved) return saved;
        } catch {
            // 瀏覽器若封鎖儲存，仍可查看預設版面。
        }
        return this.temporary || { item: this.sample, receipt: null };
    },
    save(state) {
        this.temporary = state;
        try {
            sessionStorage.setItem(this.key, JSON.stringify(state));
            return true;
        } catch {
            return false;
        }
    },
    amount(number) {
        return "NT$" + number.toLocaleString("en-US");
    },
    info(item) {
        const material = this.fabrics[item.fabric] || this.fabrics.wool;

        const size = item.fit === "custom"
            ? "自訂尺寸"
            : "標準 " + item.fit;

        const basePrice = item.basePrice ?? 1800;
        const extraPrice = item.fabricPrice ?? material.extra;

        return {
            clothing: item.clothing ?? "Jacket",
            fabric: material.name,
            size: size,
            description: (item.clothing ?? "Jacket")
                + " / " + material.name
                + " / " + size,
            base: this.amount(basePrice),
            extra: this.amount(extraPrice),
            total: this.amount(basePrice + extraPrice)
        };
    }
};

if (previewOnly) {
    const homepage = "index.html";
    document.querySelectorAll(".logo, .home").forEach(link => link.href = homepage);
}
