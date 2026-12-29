const clothingInputs = document.querySelectorAll(
    'input[name="clothing"]'
);

const fabricInputs = document.querySelectorAll(
    'input[name="fabric"]'
);

function updatePrice() {

    const clothing = document.querySelector(
        'input[name="clothing"]:checked'
    );

    const fabric = document.querySelector(
        'input[name="fabric"]:checked'
    );

    const basePrice = Number(clothing.dataset.price);
    const fabricPrice = Number(fabric.dataset.price);

    const totalPrice = basePrice + fabricPrice;

    document.getElementById("selected-clothing").textContent =
        clothing.value;

    document.getElementById("preview-clothing").textContent =
        clothing.value;

    document.getElementById("base-price").textContent =
        "NT$" + basePrice.toLocaleString();

    document.getElementById("estimated-price").textContent =
        "NT$" + basePrice.toLocaleString();

    document.getElementById("final-price").textContent =
        "NT$" + totalPrice.toLocaleString();

}

clothingInputs.forEach(input => {
    input.addEventListener("change", updatePrice);
});

fabricInputs.forEach(input => {
    input.addEventListener("change", updatePrice);
});

updatePrice();

const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");

const bottomBar = document.getElementById(
    "configuration-bottom"
);

const steps = document.querySelectorAll(".customize-step");

function showStep(step) {

    step1.hidden = step !== 1;
    step2.hidden = step !== 2;
    bottomBar.hidden = step !== 2;

    steps.forEach((item, index) => {
        item.classList.toggle("active", index === step - 1);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

document.getElementById("next-step")
    .addEventListener("click", () => {

        if (!selectedImage) {
            alert("請先上傳設計圖片");
            return;
        }

        showStep(2);

    });

document.getElementById("back-step")
    .addEventListener("click", () => {
        showStep(1);
    });

showStep(1);

const imageInput = document.getElementById("design-image");
const uploadArea = document.querySelector(".upload-area");
const previewImage = document.getElementById("preview-image");
const previewPlaceholder = document.getElementById("preview-placeholder");

let selectedImage = null;

const uploadPreview = document.createElement("img");

uploadPreview.className = "upload-preview";
uploadPreview.alt = "設計圖片預覽";
uploadPreview.hidden = true;

uploadArea.appendChild(uploadPreview);

function handleImage(file) {

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("請上傳 JPG、PNG 或 WEBP 格式的圖片");
        return;
    }

    if (file.size > 15 * 1024 * 1024) {
        alert("圖片大小不可超過 15MB");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        const image = new Image();

        image.onload = function () {

            const maxSize = 1200;

            const scale = Math.min(
                1,
                maxSize / Math.max(image.width, image.height)
            );

            const canvas = document.createElement("canvas");

            canvas.width = Math.max(
                1, Math.round(image.width * scale)
            );

            canvas.height = Math.max(
                1, Math.round(image.height * scale)
            );

            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "#ffffff";

            ctx.fillRect(
                0, 0, canvas.width, canvas.height
            );

            ctx.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const compressedImage = canvas.toDataURL(
                "image/jpeg", 0.85
            );

            const compressedBytes = atob(
                compressedImage.split(",")[1]
            ).length;

            if (compressedBytes > 2 * 1024 * 1024) {
                alert("壓縮後的圖片仍超過 2MB");
                return;
            }

            selectedImage = compressedImage;

            uploadPreview.src = selectedImage;
            uploadPreview.hidden = false;

            previewImage.src = selectedImage;
            previewImage.hidden = false;

            previewPlaceholder.hidden = true;

            uploadArea.classList.add("has-image");

            console.log(
                "原始圖片:",
                (file.size / 1024).toFixed(2) + " KB"
            );

            console.log(
                "壓縮後:",
                (compressedBytes / 1024).toFixed(2) + " KB"
            );

            console.log(
                "圖片尺寸:",
                canvas.width + " × " + canvas.height
            );

        };

        image.onerror = function () {
            alert("圖片無法讀取，請重新選擇");
        };

        image.src = reader.result;

    };

    reader.onerror = function () {
        alert("圖片讀取失敗，請重新選擇");
    };

    reader.readAsDataURL(file);

}

imageInput.addEventListener("change", function () {

    handleImage(imageInput.files[0]);

    imageInput.value = "";

});

uploadArea.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadArea.classList.add("dragging");

});

uploadArea.addEventListener("dragleave", function () {

    uploadArea.classList.remove("dragging");

});

uploadArea.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadArea.classList.remove("dragging");

    handleImage(event.dataTransfer.files[0]);

});

document.getElementById("change-image")
    .addEventListener("click", function () {

        imageInput.click();

    });

    const sizeModeInputs = document.querySelectorAll(
    'input[name="size-mode"]'
);

const standardSize = document.getElementById("standard-size");
const customSize = document.getElementById("custom-size");

function updateSizeMode() {

    const mode = document.querySelector(
        'input[name="size-mode"]:checked'
    ).value;

    standardSize.hidden = mode !== "standard";
    customSize.hidden = mode !== "custom";

}

sizeModeInputs.forEach(input => {
    input.addEventListener("change", updateSizeMode);
});

updateSizeMode();

const measurements = {

    "T-Shirt": [
        "身高", "肩寬", "胸圍", "衣長", "袖長"
    ],

    "Shirt": [
        "身高", "肩寬", "領圍", "胸圍", "衣長", "袖長"
    ],

    "Pants": [
        "身高", "腰圍", "臀圍", "褲長", "內側褲長"
    ],

    "Jacket": [
        "身高", "肩寬", "胸圍", "腰圍", "衣長", "袖長"
    ],

    "Coat": [
        "身高", "肩寬", "胸圍", "衣長", "袖長"
    ],

    "Set-up": [
        "身高", "肩寬", "胸圍", "衣長", "袖長",
        "腰圍", "臀圍", "褲長", "內側褲長"
    ]

};

const measurementContainer = document.querySelector(
    ".measurement-container"
);

function updateMeasurements() {

    const clothing = document.querySelector(
        'input[name="clothing"]:checked'
    ).value;

    measurementContainer.innerHTML = "";

    measurements[clothing].forEach(item => {

        measurementContainer.innerHTML += `
            <label>
                <span>${item}（cm）</span>
                <input type="number"
                    name="${item}"
                    min="1"
                    max="300"
                    step="0.1"
                    placeholder="請輸入尺寸">
            </label>
        `;

    });

}

clothingInputs.forEach(input => {
    input.addEventListener("change", updateMeasurements);
});

updateMeasurements();

const fabricRecommendations = {

    "T-Shirt": ["Cotton", "Polyester"],

    "Shirt": ["Cotton", "Linen", "Silk"],

    "Pants": ["Denim", "Cotton", "Wool"],

    "Jacket": ["Wool", "Linen", "Denim"],

    "Coat": ["Wool", "Polyester"],

    "Set-up": ["Wool", "Linen", "Cotton"]

};

const fabricCards = document.querySelectorAll(".fabric-card");

function updateRecommendations() {

    const clothing = document.querySelector(
        'input[name="clothing"]:checked'
    ).value;

    const recommended = fabricRecommendations[clothing];

    fabricCards.forEach(card => {

        const fabric = card.querySelector("input").value;

        const isRecommended = recommended.includes(fabric);

        card.classList.toggle("recommended", isRecommended);

        card.style.order = isRecommended ? 0 : 1;

    });

}

clothingInputs.forEach(input => {
    input.addEventListener("change", updateRecommendations);
});

updateRecommendations();

document.getElementById("confirm-design")
    .addEventListener("click", function () {

        const clothing = document.querySelector(
            'input[name="clothing"]:checked'
        );

        const fabric = document.querySelector(
            'input[name="fabric"]:checked'
        );

        const mode = document.querySelector(
            'input[name="size-mode"]:checked'
        ).value;

        let sizeDetail = "";

        if (mode === "standard") {

            sizeDetail = document.querySelector(
                'input[name="size"]:checked'
            ).value;

        } else {

            const inputs = measurementContainer.querySelectorAll("input");

            const values = [];

            for (const input of inputs) {

                const value = Number(input.value);

                if (input.value === "" ||
                    !Number.isFinite(value) ||
                    value < 1 ||
                    value > 300) {

                    alert("請正確輸入" + input.name);

                    input.focus();

                    return;

                }

                values.push(
                    input.name + ": " + value + " cm"
                );

            }

            sizeDetail = values.join(" / ");

        }

        if (!selectedImage) {
            alert("請先上傳設計圖片");
            return;
        }

        const design = {

            clothing: clothing.value,

            fabric: fabric.value,

            sizeMode: mode,

            sizeDetail: sizeDetail,

            image: selectedImage,

            description: document.getElementById(
                "design-requirements"
            ).value,

            basePrice: Number(clothing.dataset.price),

            fabricPrice: Number(fabric.dataset.price),

            totalPrice: Number(clothing.dataset.price)
                      + Number(fabric.dataset.price)

        };

        const measurements = {};
        
        if (mode === "custom") {
            for (const input of measurementContainer.querySelectorAll("input")) {
                measurements[input.name] = Number(input.value);
            }
        }
        
        const item = {
            ...design,
            fabric: design.fabric.toLowerCase(),
            fit: mode === "custom" ? "custom" : sizeDetail,
            notes: design.description,
            measurements,
            shoulder: measurements["肩寬"] ?? "—",
            chest: measurements["胸圍"] ?? "—",
            lengthCm: measurements["衣長"] ?? "—",
            sleeve: measurements["袖長"] ?? "—"
        };
        
        try {
            sessionStorage.setItem(
                "nui.cart.demo.v1",
                JSON.stringify({
                    item: item,
                    receipt: null
                })
            );
        } catch {
            alert("無法暫存設計 請確認瀏覽器允許儲存或改用較小的圖片");
            return;
        }
        
        location.href = "cart.html";

    });
