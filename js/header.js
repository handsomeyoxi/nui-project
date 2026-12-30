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