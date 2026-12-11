const WHATSAPP = NUKKAD_SETTINGS.whatsappNumber;
const PRODUCTS = NUKKAD_PRODUCTS;
const STEPS = ["New", "Packed", "Out for delivery", "Delivered"];
const $ = id => document.getElementById(id);
let language = "en";
let state = {shop:"",orders:[],items:{}};
try {
  state = JSON.parse(localStorage.getItem("nukkadShop") || "null") || state;
} catch (error) {
  $("shopMsg").textContent = "Saved shop data could not be read.";
}
state.orders = (state.orders || []).map(order => ({
  text: order.text || order.t || "",
  status: Number(order.status ?? order.s) || 0
}));
state.items = state.items || {};
PRODUCTS.forEach(product => {
  const legacy = state.items[product.name.en];
  if (legacy && !state.items[product.id]) state.items[product.id] = legacy;
});

const nameOf = product => product.name[language];
const esc = text => String(text).replace(/[&<>"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char]));
const itemSettings = product => state.items[product.id] || [false, product.price];
function save() {
  try {
    localStorage.setItem("nukkadShop", JSON.stringify(state));
  } catch (error) {
    $("shopMsg").textContent = "This browser could not save shop data.";
  }
}

function renderOrders() {
  const delivered = state.orders.filter(order => order.status === 3);
  const deliveredTotal = delivered.reduce((sum, order) => {
    const total = Number((order.text.match(/Total: ₹([\d,]+)/) || [0, "0"])[1].replace(/,/g, ""));
    return sum + total;
  }, 0);
  $("sum").textContent = language === "en"
    ? `Delivered: ${delivered.length} orders, ₹${deliveredTotal}`
    : `डिलीवर हुए: ${delivered.length} ऑर्डर, ₹${deliveredTotal}`;
  $("list").innerHTML = state.orders.map((order, index) => {
    const phone = (order.text.match(/Phone: (\d{10})/) || [])[1];
    const status = STEPS[order.status] || STEPS[0];
    return `<div class="card">${esc(order.text)}\n<button data-order="${index}">${status}${order.status < 3 ? (language === "en" ? " (tap when next step is done)" : " (अगला चरण पूरा होने पर दबाएँ)") : ""}</button> ${phone ? `<a class="b" href="https://wa.me/91${phone}">${language === "en" ? "Message customer" : "ग्राहक को संदेश"}</a>` : ""}</div>`;
  }).join("") || (language === "en" ? "No orders yet." : "अभी कोई ऑर्डर नहीं है।");
}

function renderItems() {
  const query = $("q").value.trim().toLocaleLowerCase();
  $("rows").innerHTML = PRODUCTS.filter(product =>
    product.name.en.toLocaleLowerCase().includes(query) || product.name.hi.toLocaleLowerCase().includes(query)
  ).map(product => {
    const [selected, price] = itemSettings(product);
    const stockText = product.inStock ? "" : `<span class="stock">${language === "en" ? "Out of stock" : "स्टॉक में नहीं"}</span>`;
    return `<div class="row"><label><input type="checkbox" data-selected="${product.id}" ${selected ? "checked" : ""}> ${product.emoji} ${esc(nameOf(product))}${stockText}</label><input type="number" min="0" data-price="${product.id}" value="${Number(price) || 0}" aria-label="${language === "en" ? "Price" : "कीमत"}"></div>`;
  }).join("");
}

document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.tab) {
    $("orders").hidden = target.dataset.tab !== "orders";
    $("items").hidden = target.dataset.tab !== "items";
  }
  if (target.dataset.order !== undefined) {
    const order = state.orders[Number(target.dataset.order)];
    if (order) {
      order.status = Math.min(3, (Number(order.status) || 0) + 1);
      save();
      renderOrders();
    }
  }
  if (target.id === "language") {
    language = language === "en" ? "hi" : "en";
    document.documentElement.lang = language;
    $("language").textContent = language === "en" ? "हिंदी" : "English";
    document.querySelectorAll("[data-en][data-hi]").forEach(element => {
      element.textContent = element.dataset[language];
    });
    $("stockNote").textContent = language === "en"
      ? "Out-of-stock status is set in products.js. This offline app cannot sync stock to other devices."
      : "स्टॉक की स्थिति products.js में सेट होती है। यह ऑफलाइन ऐप दूसरे डिवाइस पर स्टॉक अपडेट नहीं कर सकता।";
    $("paste").placeholder = language === "en" ? "Paste the WhatsApp order here" : "WhatsApp ऑर्डर यहाँ पेस्ट करें";
    $("add").textContent = language === "en" ? "Add order" : "ऑर्डर जोड़ें";
    $("q").placeholder = language === "en" ? "Search item" : "सामान खोजें";
    $("share").textContent = language === "en" ? "Send my list on WhatsApp" : "मेरी सूची WhatsApp पर भेजें";
    renderOrders();
    renderItems();
  }
  if (target.id === "add") {
    const text = $("paste").value.trim();
    if (!text) return;
    state.orders.unshift({text, status:0});
    $("paste").value = "";
    save();
    renderOrders();
  }
  if (target.id === "share") {
    if (!/^91\d{10}$/.test(WHATSAPP)) {
      $("shopMsg").textContent = language === "en"
        ? "Setup needed: add your WhatsApp number in products.js."
        : "सेटअप बाकी है: products.js में WhatsApp नंबर भरें।";
      return;
    }
    const lines = PRODUCTS.filter(product => itemSettings(product)[0] && product.inStock).map(product =>
      `${nameOf(product)}: ₹${itemSettings(product)[1]}`);
    const text = [`Items in stock at ${state.shop}`, ...lines].join("\n");
    location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }
});

$("rows").addEventListener("change", event => {
  const target = event.target;
  const id = target.dataset.selected || target.dataset.price;
  if (!id) return;
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;
  const settings = itemSettings(product);
  if (target.dataset.selected) settings[0] = target.checked;
  else settings[1] = Math.max(0, Number(target.value) || 0);
  state.items[id] = settings;
  save();
});
$("q").addEventListener("input", renderItems);
$("shop").value = state.shop || "";
$("shop").addEventListener("input", event => {
  state.shop = event.target.value;
  save();
});

renderOrders();
renderItems();
