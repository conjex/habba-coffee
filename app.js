/* حَبّة — interactions */
const CONFIG = {
  // رقم الواتساب بصيغة دولية بدون + (ديمو — بدّله برقم العميل)
  whatsapp: "201000000000",
  currency: "ج.م"
};

const MENU = [
  { cat: "hot", id: "espresso",  name: "إسبريسو مزدوج",   desc: "18 جرام بن مختص، استخلاص 27 ثانية", price: 55,  img: "espresso",  tag: "الأكثر طلبًا" },
  { cat: "hot", id: "americano", name: "أمريكانو",         desc: "إسبريسو مع ماية سخنة، خفيف وواضح", price: 60,  img: "americano" },
  { cat: "hot", id: "cappuccino",name: "كابتشينو",         desc: "إسبريسو وحليب مبخّر ورغوة كتيفة", price: 75,  img: "cappuccino" },
  { cat: "hot", id: "latte",     name: "لاتيه",            desc: "حليب زيادة، طعم ناعم، وشكل على الوش", price: 80,  img: "latte" },
  { cat: "hot", id: "flatwhite", name: "فلات وايت",        desc: "دبل شوت وحليب قليل، تركيز أعلى", price: 85,  img: "flatwhite", tag: "اختيار القهوجي" },
  { cat: "hot", id: "v60",       name: "V60 إثيوبيا",      desc: "تحضير يدوي، نوتات فواكه وحموضة لطيفة", price: 95,  img: "v60" },
  { cat: "hot", id: "turkish",   name: "قهوة تركي",        desc: "على الرملة، سادة أو بمذاق الهيل", price: 45,  img: "turkish" },
  { cat: "hot", id: "mocha",     name: "موكا ساخن",        desc: "شوكولاتة دارك مع إسبريسو وحليب", price: 90,  img: "mocha" },

  { cat: "cold", id: "icelatte",   name: "آيس لاتيه",       desc: "إسبريسو وتلج وحليب بارد", price: 85,  img: "icelatte", tag: "الأكثر طلبًا" },
  { cat: "cold", id: "spanish",    name: "سبانيش لاتيه",    desc: "حليب مكثّف محلى مع إسبريسو وتلج", price: 95,  img: "spanish" },
  { cat: "cold", id: "iceamericano", name: "آيس أمريكانو",  desc: "منعش، من غير حليب", price: 70,  img: "iceamericano" },
  { cat: "cold", id: "coldbrew",   name: "كولد برو",        desc: "منقّع 18 ساعة، حلاوة طبيعية", price: 90,  img: "coldbrew" },
  { cat: "cold", id: "frappe",     name: "فرابتشينو كراميل",desc: "مخفوق مع كريمة وكراميل", price: 100, img: "frappe" },

  { cat: "sweet", id: "croissant", name: "كرواسون بالزبدة", desc: "بيتعمل كل صبح في المطبخ", price: 50, img: "croissant", tag: "طازة النهاردة" },
  { cat: "sweet", id: "choc-croissant", name: "كرواسون شوكولاتة", desc: "محشي شوكولاتة دارك", price: 60, img: "choc-croissant" },
  { cat: "sweet", id: "cheesecake", name: "تشيز كيك فراولة", desc: "قطعة سخية، بيسكوت بالزبدة", price: 85, img: "cheesecake" },
  { cat: "sweet", id: "cake",      name: "كيكة التمر",      desc: "وصفة بيتي مع صوص كراميل", price: 70, img: "cake" },
  { cat: "sweet", id: "cookie",    name: "كوكيز شوكولاتة",  desc: "طري من جوه، مقرمش من برّه", price: 40, img: "cookie" },
  { cat: "sweet", id: "brownie",   name: "براوني",          desc: "شوكولاتة غامقة مع جوز", price: 65, img: "brownie" }
];

const state = { cat: "hot", cart: {} };

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => `${n} ${CONFIG.currency}`;

/* ---------- menu ---------- */
function renderMenu() {
  const grid = $("#menuGrid");
  grid.innerHTML = MENU.filter(i => i.cat === state.cat).map((i, idx) => `
    <article class="item" style="animation-delay:${idx * 30}ms">
      <img class="item-img" src="img/${i.img}.jpg" alt="${i.name}" loading="lazy" width="200" height="200">
      <div class="item-body">
        <h3 class="item-name">${i.name}${i.tag ? `<span class="badge">${i.tag}</span>` : ""}</h3>
        <p class="item-desc">${i.desc}</p>
        <div class="item-price">${i.price} <span>${CONFIG.currency}</span></div>
      </div>
      <button class="add${state.cart[i.id] ? " is-added" : ""}" data-add="${i.id}" aria-label="أضف ${i.name}">${state.cart[i.id] ? "✓" : "+"}</button>
    </article>`).join("");
}

$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(t => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
  tab.classList.add("is-active");
  tab.setAttribute("aria-selected", "true");
  state.cat = tab.dataset.cat;
  renderMenu();
}));

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const id = btn.dataset.add;
  state.cart[id] = (state.cart[id] || 0) + 1;
  btn.classList.add("is-added");
  btn.textContent = "✓";
  updateOrderBar();
});

/* ---------- order bar ---------- */
function cartSummary() {
  const lines = Object.entries(state.cart).map(([id, qty]) => {
    const item = MENU.find(i => i.id === id);
    return { name: item.name, qty, sum: item.price * qty };
  });
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.sum, 0);
  return { lines, count, total };
}

function updateOrderBar() {
  const { count, total } = cartSummary();
  const bar = $("#orderBar");
  $("#orderCount").textContent = count === 1 ? "صنف واحد" : `${count} أصناف`;
  $("#orderTotal").textContent = money(total);
  bar.hidden = count === 0;
  requestAnimationFrame(() => bar.classList.toggle("is-visible", count > 0));
  document.body.classList.toggle("has-order", count > 0);
}

$("#orderSend").addEventListener("click", () => {
  const { lines, total } = cartSummary();
  const body = [
    "طلب من موقع حَبّة:",
    ...lines.map(l => `• ${l.qty} × ${l.name} = ${l.sum} ${CONFIG.currency}`),
    "",
    `الإجمالي: ${total} ${CONFIG.currency}`
  ].join("\n");
  openWhatsApp(body);
});

/* ---------- whatsapp links ---------- */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}
function openWhatsApp(text) {
  window.open(waLink(text), "_blank", "noopener");
}
$$("[data-wa]").forEach(a => {
  a.setAttribute("href", waLink(a.dataset.wa));
  a.setAttribute("target", "_blank");
  a.setAttribute("rel", "noopener");
});

/* ---------- header + reveal ---------- */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 12);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { threshold: 0.14 });
$$(".reveal").forEach(el => io.observe(el));
// safety: never leave content hidden if the observer never fires
setTimeout(() => $$(".reveal").forEach(el => el.classList.add("is-in")), 1400);

/* ---------- open / closed ---------- */
(function openState() {
  const now = new Date();
  const h = now.getHours() + now.getMinutes() / 60;
  const friday = now.getDay() === 5;
  const open = friday ? (h >= 14 && h < 24) : (h >= 8 && h < 24);
  const el = $("#openState");
  if (!open) { el.textContent = "مقفول دلوقتي — اطلب على واتساب"; el.classList.add("is-closed"); }
})();

renderMenu();
updateOrderBar();
