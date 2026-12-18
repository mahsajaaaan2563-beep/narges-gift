const scenes = document.querySelectorAll(".scene");
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const next = document.getElementById("next");
const cards = document.querySelectorAll(".card");
let current = 0, index = 0, scale = 1, last = 0;

function go(n) {
    scenes[current].classList.remove("on");
    scenes[n].classList.add("on");
    current = n;
    if (n === 3) { rain(); setInterval(rain, 4000); }
}

/* فرار دکمه‌ی «نه» */
function flee(e) {
    e.preventDefault();
    if (current !== 1 || Date.now() - last < 250) return;
    last = Date.now();
    scale = Math.min(scale + .12, 1.9);
    yes.style.transform = `scale(${scale})`;

    const old = no.getBoundingClientRect(), y = yes.getBoundingClientRect();
    const w = old.width, h = old.height;
    let x, t, tries = 0;
    do {
        x = 12 + Math.random() * (innerWidth - w - 24);
        t = 12 + Math.random() * (innerHeight - h - 24);
    } while (++tries < 60 && (
        (x < y.right + 40 && x + w > y.left - 40 && t < y.bottom + 40 && t + h > y.top - 40) ||
        Math.hypot(x - old.left, t - old.top) < 120));

    if (no.style.position !== "fixed") {
        Object.assign(no.style, { position: "fixed", left: old.left + "px", top: old.top + "px" });
        no.offsetWidth;
    }
    no.style.left = x + "px";
    no.style.top = t + "px";
}
["pointerenter", "touchstart", "mousedown", "click"].forEach(type =>
    no.addEventListener(type, flee, { passive: false }));

yes.onclick = () => { no.hidden = true; go(2); };

/* کارت‌ها */
function openCard(card) {
    if (card.classList.contains("opened")) return;
    card.textContent = card.dataset.text;
    card.classList.add("opened");
    next.textContent = index < 2 ? "می‌خوای کارت بعدی رو ببینی؟ 👀" : "تموم شد 💗";
    next.hidden = false;
}
cards.forEach(card => card.onclick = () => openCard(card));

next.onclick = () => {
    if (index === 2) return go(3);
    next.hidden = true;
    const card = cards[++index];
    card.hidden = false;
    openCard(card);
    next.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

/* بارش ایموجی */
function rain() {
    const icons = ["🌸", "🌷", "💗", "✨", "🤍"];
    for (let i = 0; i < 14; i++) {
        const s = document.createElement("span");
        s.className = "fall";
        s.textContent = icons[Math.floor(Math.random() * icons.length)];
        s.style.left = Math.random() * 92 + "vw";
        s.style.fontSize = 18 + Math.random() * 16 + "px";
        s.style.animationDuration = 7 + Math.random() * 4 + "s";
        s.style.animationDelay = Math.random() * 3 + "s";
        s.onanimationend = () => s.remove();
        document.body.appendChild(s);
    }
} 