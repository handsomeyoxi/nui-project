const hero = document.querySelector(".hero");
const carousel = document.querySelector(".carousel");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const bars = document.querySelectorAll(".progress");


const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);

carousel.appendChild(firstClone);
carousel.prepend(lastClone);

let current = 1;
let isMoving = false;
let isPaused = hero.matches(":hover");

let elapsed = 0;
let duration = 3000;
let lastTime = null;

carousel.style.transition = "none";
carousel.style.transform = "translateX(-100%)";

function getIndex() {
    return (current - 1 + slides.length)
        % slides.length;
}


function updateIndicators() {
    dots.forEach(function(dot, i) {
        dot.classList.toggle("active", i === getIndex());
        bars[i].style.width = "0%";
    });

    elapsed = 0;
}

function showSlide() {
    isMoving = true;

    carousel.style.transition =
        "transform 0.7s ease-in-out";

    carousel.style.transform =
        `translateX(-${current * 100}%)`;

    updateIndicators();
}


document.querySelector(".next").onclick = function() {
    if (isMoving) return;

    current++;
    showSlide();
};


document.querySelector(".prev").onclick = function() {
    if (isMoving) return;

    current--;
    showSlide();
};

carousel.addEventListener("transitionend", function(event) {
    if (event.target !== carousel ||
        event.propertyName !== "transform") return;

    if (current === slides.length + 1) {
        carousel.style.transition = "none";
        current = 1;
    }

    if (current === 0) {
        carousel.style.transition = "none";
        current = slides.length;
    }

    carousel.style.transform =
        `translateX(-${current * 100}%)`;

    carousel.getBoundingClientRect();

    isMoving = false;
});

dots.forEach(function(dot, i) {
    dot.onclick = function() {
        if (isMoving || current === i + 1) return;

        current = i + 1;
        showSlide();
    };
});

hero.addEventListener("mouseenter", function() {
    isPaused = true;
});

hero.addEventListener("mouseleave", function() {
    isPaused = false;
});

function animate(time) {
    if (lastTime === null) {
        lastTime = time;
    }

    const delta = time - lastTime;
    lastTime = time;

    if (!isPaused && !isMoving) {
        elapsed += delta;

        let percent = Math.min(
            elapsed / duration * 100, 100
        );

        bars[getIndex()].style.width =
            percent + "%";

        if (elapsed >= duration) {
            current++;
            showSlide();
        }
    }

    requestAnimationFrame(animate);
}

updateIndicators();
requestAnimationFrame(animate);

function drawIcons() {
    if (window.lucide) {
        lucide.createIcons();
    } else {
        setTimeout(drawIcons, 100); 
    }
}
drawIcons();

const materials = [
    {
        title: "Cotton — 棉",
        image: "images/fabrics/cotton.jpg",
        text: "柔軟舒適，具有良好的透氣性，適合日常穿著。"
    },
    {
        title: "Linen — 亞麻",
        image: "images/fabrics/linen.jpg",
        text: "自然的紋理與清爽的觸感，適合夏季服裝。"
    },
    {
        title: "Wool — 羊毛",
        image: "images/fabrics/wool.jpg",
        text: "具有良好的保暖性與自然垂墜感。"
    },
    {
        title: "Silk — 絲綢",
        image: "images/fabrics/silk.jpg",
        text: "細緻柔滑，呈現優雅的自然光澤。"
    },
    {
        title: "Denim — 丹寧",
        image: "images/fabrics/denim.jpg",
        text: "耐磨且具有獨特的質感。"
    },
    {
        title: "Polyester — 聚酯纖維",
        image: "images/fabrics/polyester.jpg",
        text: "耐用且易於保養，不易起皺。"
    }
];

const materialItems =
    document.querySelectorAll(".material-item");

const materialPreview =
    document.querySelector(".material-preview");

const materialImage =
    document.querySelector("#material-image");

const materialTitle =
    document.querySelector("#material-title");

const materialText =
    document.querySelector("#material-text");

let selectedMaterial = 0;
let materialTimer;

function changeMaterial(index) {

    if (selectedMaterial === index) return;

    selectedMaterial = index;

    clearTimeout(materialTimer);

    materialItems.forEach(function(item, i) {
        item.classList.toggle("active", i === index);
    });

    materialPreview.style.opacity = "0";

    materialTimer = setTimeout(function() {

        materialImage.src = materials[index].image;
        materialImage.alt = materials[index].title;

        materialTitle.textContent =
            materials[index].title;

        materialText.textContent =
            materials[index].text;

        materialPreview.style.opacity = "1";

    }, 200);
}

materialItems.forEach(function(item, index) {

    item.addEventListener("mouseenter", function() {
        changeMaterial(index);
    });

    item.addEventListener("click", function() {
        changeMaterial(index);
    });

});

const slideItems = { slide1: "avant-8", slide2: "avant-7", slide3: "avant-6" };

document.querySelectorAll(".slide").forEach(function (slide) {
    slide.style.cursor = "pointer";
    slide.addEventListener("click", function (event) {
        if (event.target.closest("a")) return;
        const name = Object.keys(slideItems).find(c => slide.classList.contains(c));
        const gallery = document.querySelector(".slide1 .slide-content a").href;
        location.href = gallery + "?item=" + slideItems[name];
    });
});

document.addEventListener("click", function (event) {
  const btn = event.target.closest(".material-item");
  if (!btn) return;

  const codes = ["cotton", "linen", "wool", "silk", "denim", "polyester"];
  const i = Array.from(document.querySelectorAll(".material-item")).indexOf(btn);

  let url = "materials.html#" + codes[i];
  if (location.hostname === "htmlpreview.github.io") {
    url = location.origin + "/?" + new URL(url, document.baseURI).href;
  }
  location.href = url;
});
