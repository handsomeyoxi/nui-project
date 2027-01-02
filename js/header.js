(() => {
    const hamburger = document.querySelector(".hamburger");
    const nav = document.querySelector("header nav");
    const navItems = document.querySelectorAll("header .nav-item");
    const mobile = window.matchMedia("(max-width: 768px)");

    if (!hamburger || !nav) return;


    function closeSubmenus() {
        navItems.forEach(item => {
            item.classList.remove("active");
        });
    }


    function closeMenu() {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "開啟選單");
        closeSubmenus();
    }


    hamburger.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");

        hamburger.classList.toggle("active", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
        hamburger.setAttribute(
            "aria-label",
            isOpen ? "關閉選單" : "開啟選單"
        );

        if (!isOpen) closeSubmenus();
    });

    
    
    navItems.forEach(item => {
        const link = item.querySelector("a");
        const menu = item.querySelector(".mega-menu");

        if (!link || !menu) return;

        link.addEventListener("click", event => {
            if (!mobile.matches) return;

            if (!item.classList.contains("active")) {
                event.preventDefault();
                closeSubmenus();
                item.classList.add("active");
            }
        });
    });


    document.addEventListener("click", event => {
        if (!event.target.closest("header")) {
            closeMenu();
        }
    });

    nav.addEventListener("click", event => {
        if (event.target.closest("a") && !event.defaultPrevented) {
            closeMenu();
        }
    });


    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav.classList.contains("active")) {
            closeMenu();
            hamburger.focus();
        }
    });


    mobile.addEventListener("change", closeMenu);
})();

if (location.hostname === "htmlpreview.github.io") {
    const pages = {
        "support.html": { 訂購流程:"process", 尺寸測量指南:"size", 尺寸指南:"size", 布料選擇指南:"fabric",
            設計圖片上傳指南:"upload", 報價說明:"price", 常見問題:"faq", 付款方式:"shipping",
            配送資訊:"shipping", 退換貨政策:"return", 聯絡我們:"contact" },
        "materials.html": { 棉:"cotton", 亞麻:"linen", 羊毛:"wool", 絲綢:"silk", 聚酯纖維:"polyester", 牛仔布:"denim" }
    };
    document.querySelectorAll("header .mega-menu a, footer a").forEach(a => {
        for (const page in pages) {
            const id = pages[page][a.textContent.trim()];
            if (id) a.href = "https://htmlpreview.github.io/?" + new URL(page, document.baseURI).href + "#" + id;
        }
    });
    const scrollToHash = () => document.getElementById(location.hash.slice(1))?.scrollIntoView();
    setTimeout(scrollToHash, 800);
    window.addEventListener("hashchange", scrollToHash);
}

if (location.hostname === "htmlpreview.github.io" && window.navigation) {
    navigation.addEventListener("navigate", event => {
        const url = event.destination.url;
        if (url.startsWith("https://raw.githubusercontent.com/") && event.cancelable) {
            event.preventDefault();
            setTimeout(() => { location.href = "https://htmlpreview.github.io/?" + url; });
        }
    });
}
