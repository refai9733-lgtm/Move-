let selectedSize = "";
let selectedColor = "";

function changeImg(el) {
    document.getElementById("mainImg").src = el.src;
}

// Sizes
document.querySelectorAll(".sizes button").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".sizes button")
            .forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSize = btn.dataset.size;
        updateLink();
    });
});

// Colors
document.querySelectorAll(".colors button").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".colors button")
            .forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedColor = btn.dataset.color;
        updateLink();
    });
});

function updateLink() {
    let msg = `طلب جديد:%0Aالمنتج: Shania Sweatshirt%0Aاللون: ${selectedColor}%0Aالمقاس: ${selectedSize}%0Aالسعر: 649 جنيه`;
    document.getElementById("orderBtn").href =
        `https://wa.me/201020638904?text=${msg}`;
}
document.getElementById("bundleBtn").addEventListener("click", () => {
    if (!selectedSize || !selectedColor) {
        alert("من فضلك اختر المقاس واللون الأول");
        return;
    }

    let msg =
        `طلب عرض خاص 🔥%0A` +
        `المنتج: Shania Sweatshirt%0A` +
        `الكمية: قطعتين%0A` +
        `اللون: ${selectedColor}%0A` +
        `المقاس: ${selectedSize}%0A` +
        `السعر: 1199 جنيه`;

    window.open(
        `https://wa.me/201020638904?text=${msg}`,
        "_blank"
    );
});
document.getElementById("bundleBtn").addEventListener("click", () => {
    let c1 = document.getElementById("color1").value;
    let s1 = document.getElementById("size1").value;
    let c2 = document.getElementById("color2").value;
    let s2 = document.getElementById("size2").value;

    if (!c1 || !s1 || !c2 || !s2) {
        alert("من فضلك اختر اللون والمقاس للقطعتين");
        return;
    }

    let msg =
        `🔥 طلب عرض قطعتين 🔥%0A` +
        `المنتج: Shania Sweatshirt%0A` +
        `———%0A` +
        `القطعة الأولى:%0A` +
        `اللون: ${c1}%0Aالمقاس: ${s1}%0A` +
        `———%0A` +
        `القطعة الثانية:%0A` +
        `اللون: ${c2}%0Aالمقاس: ${s2}%0A` +
        `———%0A` +
        `السعر الإجمالي: 1199 جنيه`;

    window.open(
        `https://wa.me/201020638904?text=${msg}`,
        "_blank"
    );
});