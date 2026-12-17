
// ==========================================
// 1. SISTEM HALAMAN
// ==========================================

const pages = [
    "opening",
    "letter",
    "questionPage",
    "lovePage",
    "endingPage"
];

function showPage(pageId) {
    pages.forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================================
// 2. TANGGAL OTOMATIS
// ==========================================

document.getElementById("date").textContent =
    new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// ==========================================
// 3. NAVIGASI
// ==========================================

document.getElementById("openLetter").addEventListener("click", () => {
    showPage("letter");
});

document.getElementById("toQuestion").addEventListener("click", () => {
    showPage("questionPage");
});

// ==========================================
// 4. TOMBOL GAMAU AH
// ==========================================

const answerNo = document.getElementById("answerNo");

function moveNoButton() {
    const x = Math.random() * 180 - 90;
    const y = Math.random() * 100 - 50;

    answerNo.style.transform = `translate(${x}px, ${y}px)`;
}

answerNo.addEventListener("mouseenter", moveNoButton);

answerNo.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveNoButton();
});

// ==========================================
// 5. TOMBOL LOVE U TOO
// ==========================================

const answerYes = document.getElementById("answerYes");

let yesScale = 1;

const growInterval = setInterval(() => {
    if (!document.getElementById("questionPage").classList.contains("hidden")) {
        yesScale += 0.015;
        answerYes.style.transform = `scale(${yesScale})`;
    }
}, 500);

answerYes.addEventListener("click", () => {
    clearInterval(growInterval);
    showPage("lovePage");
});

// ==========================================
// 6. WALL OF LOVE - REISYA
// ==========================================

const loveDisplay = document.getElementById("loveDisplay");
const loveCount = document.getElementById("loveCount");
const startLove = document.getElementById("startLove");
const toEnding = document.getElementById("toEnding");

const TOTAL_LOVE = 1212;

let loveRunning = false;
let loveFinished = false;

const colors = [
    "#bd8986",
    "#d3a5a0",
    "#a98b86",
    "#c49b91",
    "#dfb8ae",
    "#b58c91"
];

// Membuat pola tulisan REISYA
function createNamePattern() {
    const canvas = document.createElement("canvas");

    const width = 900;
    const height = 380;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 190px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText("REISYA", width / 2, height / 2);

    const data = ctx.getImageData(
        0, 0, width, height
    ).data;

    const points = [];

    // Mengambil titik-titik dalam huruf
    for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
            const index = (y * width + x) * 4;

            if (data[index + 3] > 100) {
                points.push({ x, y });
            }
        }
    }

    // Acak titik
    for (let i = points.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [points[i], points[j]] = [points[j], points[i]];
    }

    return { points, width, height };
}

// Membuat elemen tulisan
function createLoveElement(point, width, height) {
    const element = document.createElement("span");

    element.className = "love-line";
    element.textContent = "I love you ♡";

    const x = point.x / width * 100;
    const y = point.y / height * 100;

    element.style.left = x + "%";
    element.style.top = y + "%";

    element.style.fontSize =
        (Math.random() * 3 + 7) + "px";

    element.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    element.style.setProperty(
        "--rotation",
        (Math.random() * 30 - 15) + "deg"
    );

    return element;
}

// Animasi 1212 tulisan
startLove.addEventListener("click", async () => {
    if (loveRunning || loveFinished) return;

    loveRunning = true;

    startLove.disabled = true;
    startLove.textContent = "Gathering love...";

    loveDisplay.innerHTML = "";
    loveCount.textContent = "0";

    const pattern = createNamePattern();

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < TOTAL_LOVE; i++) {
        const point = pattern.points[i % pattern.points.length];

        const element = createLoveElement(
            point,
            pattern.width,
            pattern.height
        );

        fragment.appendChild(element);

        loveCount.textContent = i + 1;

        if (i % 20 === 0 || i === TOTAL_LOVE - 1) {
            loveDisplay.appendChild(fragment);

            await new Promise(resolve =>
                setTimeout(resolve, 20)
            );
        }
    }

    loveRunning = false;
    loveFinished = true;

    startLove.classList.add("hidden");
    toEnding.classList.remove("hidden");

    document.getElementById("loveCaption").textContent =
        "Every little I love you becomes your name. ♡";
});

// ==========================================
// 7. HALAMAN PENUTUP
// ==========================================

toEnding.addEventListener("click", () => {
    showPage("endingPage");
});
