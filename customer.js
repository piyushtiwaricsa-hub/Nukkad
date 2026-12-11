const WHATSAPP = NUKKAD_SETTINGS.whatsappNumber;
const DELIVERY_CHARGE = NUKKAD_SETTINGS.deliveryCharge;
const MINIMUM_ORDER = NUKKAD_SETTINGS.minimumOrder;
const PRODUCTS = NUKKAD_PRODUCTS;
const AREAS = ["Wright Town","Napier Town","Civil Lines","Vijay Nagar","Madan Mahal","Gorakhpur","Sadar","Adhartal","Ranjhi","Gwarighat"];
const ICON = {All:"🛒",Dairy:"🥛",Grocery:"🌾",Masala:"🌶️",Vegetables:"🥕",Fruits:"🍎",Snacks:"🍪",Drinks:"🥤","Home care":"🧹","Personal care":"🧼"};
const CATEGORY_HI = {All:"सभी",Dairy:"डेयरी",Grocery:"किराना",Masala:"मसाले",Vegetables:"सब्ज़ियाँ",Fruits:"फल",Snacks:"नाश्ता",Drinks:"पेय", "Home care":"घर की सफ़ाई","Personal care":"निजी देखभाल"};
const IMAGE_PATHS = {"🥛":"images/product-01.webp","🥣":"images/product-02.webp","🧈":"images/product-03.webp","🌾":"images/product-04.webp","🍚":"images/product-05.webp","🫘":"images/product-06.webp","🛢️":"images/product-07.webp","🍬":"images/product-08.webp","🧂":"images/product-09.webp","🥔":"images/product-10.webp","🧅":"images/product-11.webp","🍅":"images/product-12.webp","🍌":"images/product-13.webp","🍎":"images/product-14.webp","🍞":"images/product-15.webp","🍟":"images/product-16.webp","🍪":"images/product-17.webp","🥤":"images/product-18.webp","🧼":"images/product-19.webp","🧺":"images/product-20.webp","🪥":"images/product-21.webp","🥭":"images/product-22.webp","🛍️":"images/product-23.webp","🛵":"images/product-24.webp","🧀":"images/product-25.svg","🫙":"images/product-26.webp","🥚":"images/product-27.webp","🍦":"images/product-28.webp","🍯":"images/product-29.webp","🫚":"images/product-30.webp","🌶️":"images/product-31.webp","🧄":"images/product-32.webp","🥕":"images/product-33.webp","🥒":"images/product-34.webp","🍆":"images/product-35.webp","🫑":"images/product-36.webp","🥦":"images/product-37.webp","🥬":"images/product-38.webp","🫛":"images/product-39.webp","🍋":"images/product-40.webp","🌽":"images/product-41.webp","🍊":"images/product-42.webp","🍇":"images/product-43.webp","🍉":"images/product-44.webp","🍍":"images/product-45.webp","🍈":"images/product-46.webp","🥥":"images/product-47.webp","🥜":"images/product-48.webp","🍜":"images/product-49.webp","🍫":"images/product-50.webp","🍿":"images/product-51.webp","🍵":"images/product-52.webp","☕":"images/product-53.webp","🧃":"images/product-54.webp","💧":"images/product-55.webp","🧽":"images/product-56.webp","🧴":"images/product-57.webp","🧻":"images/product-58.webp","🧹":"images/product-59.webp","🕯️":"images/product-60.webp","🪒":"images/product-61.webp"};
const TEXT = {
  en: {
    cart:"Cart", addStore:"Add your store", heroTitle:'Order <span class="roll"><span><em>fresh fruit</em><em>daily milk</em><em>atta and dal</em><em>your snacks</em><em>fresh fruit</em></span></span> from your Nukkad',
    heroText:"Local Jabalpur stores. Order on WhatsApp, pay at your door.", shop:"Shop", search:"Search milk, atta, chips", startShopping:"Start shopping", cartTitle:"Your cart", close:"Close",
    itemsSubtotal:"Items subtotal", deliveryCharge:"Delivery charge", minimumOrder:"Minimum order", totalLabel:"Total", clearCart:"Clear cart", yourName:"Your name", phonePlaceholder:"10-digit mobile number", addressPlaceholder:"House number, street, landmark", cashOnDelivery:"Cash on delivery", upiOnDelivery:"UPI on delivery", orderWhatsApp:"Order on WhatsApp",
    add:"Add", outOfStock:"Out of stock", emptyCart:"Your cart is empty. Add an item from the shop.", noItems:"No items found. Try another word.", setupMissing:"Setup needed: fill in your WhatsApp number, delivery charge and minimum order in products.js.", numberMissing:"Setup needed: add your WhatsApp number in products.js.", addOne:"Add one", removeOne:"Remove one", subtotal:"Items subtotal", notSet:"Not set", minimumHint:"Minimum order is calculated on items, before delivery.", deliveryUnknown:"Delivery charge is not set yet.", minOrderNotMet:"Your items are below the minimum order amount.", outOfStockCart:"Remove out-of-stock item(s) before ordering.", addItemsFirst:"Add at least one item first.", whatsappReady:"Opening WhatsApp. Press send there to finish.", added:"Added to cart", viewCart:"View cart", item:"item", items:"items", storageWarning:"This browser could not save your cart. It will be cleared when you close this page.",
    howOrdering:"How ordering works", pickItems:"Pick your items", addItems:"Add what you need to the cart.", sendWhatsApp:"Send on WhatsApp", fillAddress:"Fill in your address and press send.", payDoor:"Pay at the door", payOptions:"Cash or UPI when your order reaches you.",
    about:"About Nukkad", aboutText:"Nukkad helps people in Jabalpur order everyday groceries from local stores.", contact:"Contact", whatsappContact:"WhatsApp", numberBlank:"[Add your WhatsApp number in products.js]", email:"Email", address:"Business address", deliveryAreas:"Delivery areas", areasConfirm:"Please confirm these existing delivery areas before publishing:", refund:"Refunds and returns", refundText:"Refund or replacement policy: [Add your confirmed policy]", privacy:"Privacy", privacyText:"Your name, phone number, delivery area, address and order details are included in the WhatsApp message you choose to send. Your address form details are saved on this device for faster reordering. Add any other confirmed privacy details here: [Fill in].",
    storeName:"Store name", ownerName:"Owner name", storePhone:"10-digit mobile number", storeRequest:"Send joining request", shopType:"Kirana / grocery", dairy:"Dairy", fruitVeg:"Fruits and vegetables", bakery:"Bakery", other:"Other", storeTitle:"Add your store", storeRequestTitle:"New store request"
  },
  hi: {
    cart:"कार्ट", addStore:"अपनी दुकान जोड़ें", heroTitle:'अपने नुक्कड़ से <span class="roll"><span><em>ताज़े फल</em><em>रोज़ का दूध</em><em>आटा और दाल</em><em>आपके स्नैक्स</em><em>ताज़े फल</em></span></span> मँगाएँ',
    heroText:"जबलपुर की स्थानीय दुकानों से WhatsApp पर ऑर्डर करें, घर पर भुगतान करें।", shop:"खरीदारी", search:"दूध, आटा, चिप्स खोजें", startShopping:"खरीदारी शुरू करें", cartTitle:"आपका कार्ट", close:"बंद करें",
    itemsSubtotal:"सामान का कुल", deliveryCharge:"डिलीवरी शुल्क", minimumOrder:"न्यूनतम ऑर्डर", totalLabel:"कुल", clearCart:"कार्ट खाली करें", yourName:"आपका नाम", phonePlaceholder:"10 अंकों का मोबाइल नंबर", addressPlaceholder:"मकान नंबर, सड़क, पहचान की जगह", cashOnDelivery:"डिलीवरी पर नकद", upiOnDelivery:"डिलीवरी पर UPI", orderWhatsApp:"WhatsApp पर ऑर्डर करें",
    add:"जोड़ें", outOfStock:"स्टॉक में नहीं", emptyCart:"आपका कार्ट खाली है। दुकान से सामान जोड़ें।", noItems:"कोई सामान नहीं मिला। दूसरा शब्द खोजें।", setupMissing:"सेटअप बाकी है: products.js में WhatsApp नंबर, डिलीवरी शुल्क और न्यूनतम ऑर्डर भरें।", numberMissing:"सेटअप बाकी है: products.js में WhatsApp नंबर भरें।", addOne:"एक जोड़ें", removeOne:"एक हटाएँ", subtotal:"सामान का कुल", notSet:"सेट नहीं है", minimumHint:"न्यूनतम ऑर्डर सामान पर लागू है, डिलीवरी से पहले।", deliveryUnknown:"डिलीवरी शुल्क अभी सेट नहीं है।", minOrderNotMet:"सामान की कीमत न्यूनतम ऑर्डर से कम है।", outOfStockCart:"ऑर्डर से पहले स्टॉक में नहीं वाले सामान हटाएँ।", addItemsFirst:"पहले कम-से-कम एक सामान जोड़ें।", whatsappReady:"WhatsApp खुल रहा है। ऑर्डर पूरा करने के लिए वहाँ भेजें दबाएँ।", added:"कार्ट में जोड़ा", viewCart:"कार्ट देखें", item:"सामान", items:"सामान", storageWarning:"यह ब्राउज़र कार्ट सेव नहीं कर पाया। पेज बंद करने पर कार्ट मिट जाएगा।",
    howOrdering:"ऑर्डर कैसे करें", pickItems:"सामान चुनें", addItems:"कार्ट में ज़रूरी सामान जोड़ें।", sendWhatsApp:"WhatsApp पर भेजें", fillAddress:"पता भरें और भेजें दबाएँ।", payDoor:"घर पर भुगतान करें", payOptions:"सामान पहुँचने पर नकद या UPI से भुगतान करें।",
    about:"नुक्कड़ के बारे में", aboutText:"नुक्कड़ जबलपुर के लोगों को स्थानीय दुकानों से रोज़मर्रा का किराना मँगाने में मदद करता है।", contact:"संपर्क", whatsappContact:"WhatsApp", numberBlank:"[products.js में अपना WhatsApp नंबर भरें]", email:"ईमेल", address:"व्यापार का पता", deliveryAreas:"डिलीवरी क्षेत्र", areasConfirm:"प्रकाशित करने से पहले इन मौजूदा डिलीवरी क्षेत्रों की पुष्टि करें:", refund:"रिफंड और वापसी", refundText:"रिफंड या बदलने की नीति: [अपनी पक्की नीति भरें]", privacy:"गोपनीयता", privacyText:"आपका नाम, फोन नंबर, डिलीवरी क्षेत्र, पता और ऑर्डर की जानकारी आपके द्वारा भेजे जाने वाले WhatsApp संदेश में शामिल होगी। जल्दी दोबारा ऑर्डर करने के लिए पते की जानकारी इसी डिवाइस पर सेव रहती है। गोपनीयता से जुड़ी अन्य पक्की जानकारी यहाँ भरें: [भरें]।",
    storeName:"दुकान का नाम", ownerName:"मालिक का नाम", storePhone:"10 अंकों का मोबाइल नंबर", storeRequest:"दुकान जोड़ने का अनुरोध भेजें", shopType:"किराना", dairy:"डेयरी", fruitVeg:"फल और सब्ज़ियाँ", bakery:"बेकरी", other:"अन्य", storeTitle:"अपनी दुकान जोड़ें", storeRequestTitle:"नई दुकान का अनुरोध"
  }
};

const $ = id => document.getElementById(id);
let language = "en";
try { language = localStorage.getItem("nukkadLanguage") === "hi" ? "hi" : "en"; } catch (error) { $("msg").textContent = "Saved language could not be read."; }
let category = "All";
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("nukkadCart") || "{}");
  cart = Object.fromEntries(Object.entries(saved).filter(([id, count]) =>
    PRODUCTS.some(product => product.id === id && Number.isInteger(count) && count > 0)));
} catch (error) {
  $("msg").textContent = "Saved cart data could not be read.";
}

const copy = key => TEXT[language][key];
const productName = product => product.name[language];
const image = emoji => IMAGE_PATHS[emoji] ? `<img src="${IMAGE_PATHS[emoji]}" alt="">` : emoji;
const itemSubtotal = () => Object.entries(cart).reduce((total, [id, count]) =>
  total + PRODUCTS.find(product => product.id === id).price * count, 0);
const configuredAmount = value => value !== null && value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;
const totalAmount = () => configuredAmount(DELIVERY_CHARGE) ? itemSubtotal() + Number(DELIVERY_CHARGE) : null;
const saveCart = () => {
  try {
    localStorage.setItem("nukkadCart", JSON.stringify(cart));
  } catch (error) {
    $("msg").textContent = copy("storageWarning");
  }
};

function setLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const text = copy(element.dataset.i18n);
    if (text !== undefined) element.innerHTML = text;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = copy(element.dataset.i18nPlaceholder);
  });
  $("language").textContent = language === "en" ? "हिंदी" : "English";
  $("areaList").textContent = AREAS.join(", ");
  const areaControls = document.querySelectorAll(".areas");
  areaControls.forEach(select => {
    const previous = select.value;
    select.innerHTML = `<option value="">${language === "en" ? "Choose your area" : "अपना क्षेत्र चुनें"}</option>` +
      AREAS.map(area => `<option>${area}</option>`).join("");
    select.value = previous;
  });
  draw();
}

function quantityControls(product) {
  if (!product.inStock) return `<span class="out-of-stock">${copy("outOfStock")}</span>`;
  const count = cart[product.id] || 0;
  return count
    ? `<div class="qty"><button type="button" data-product="${product.id}" data-change="-1" aria-label="${copy("removeOne")}">−</button><b>${count}</b><button type="button" data-product="${product.id}" data-change="1" aria-label="${copy("addOne")}">+</button></div>`
    : `<div class="qty"><button type="button" data-product="${product.id}" data-change="1">${copy("add")}</button></div>`;
}

function updateCartPanel() {
  const ids = Object.keys(cart);
  $("lines").innerHTML = ids.map(id => {
    const product = PRODUCTS.find(item => item.id === id);
    return `<div class="line"><span>${image(product.emoji)}</span><p>${productName(product)}${product.inStock ? "" : `<br><span class="out-of-stock">${copy("outOfStock")}</span>`}<br><b>₹${product.price * cart[id]}</b></p>${quantityControls(product)}</div>`;
  }).join("") || copy("emptyCart");
  $("subtotal").textContent = `₹${itemSubtotal()}`;
  $("delivery").textContent = configuredAmount(DELIVERY_CHARGE) ? `₹${Number(DELIVERY_CHARGE)}` : copy("notSet");
  $("minimum").textContent = configuredAmount(MINIMUM_ORDER) ? `₹${Number(MINIMUM_ORDER)}` : copy("notSet");
  $("total").textContent = totalAmount() === null ? copy("notSet") : `₹${totalAmount()}`;
  const count = Object.values(cart).reduce((total, n) => total + n, 0);
  $("count").textContent = count;
  $("bar").textContent = `${copy("viewCart")}: ${count} ${count === 1 ? copy("item") : copy("items")}, ₹${itemSubtotal()}`;
  $("bar").classList.toggle("show", count > 0);
}

function draw(animate = false) {
  $("grid").classList.toggle("anim", animate);
  const query = $("search").value.trim().toLocaleLowerCase();
  const categories = ["All", ...new Set(PRODUCTS.map(product => product.category))];
  $("filters").innerHTML = categories.map(name => {
    const label = language === "hi" ? (CATEGORY_HI[name] || name) : name;
    return `<button type="button" data-category="${name}" aria-pressed="${name === category}">${ICON[name]} ${label}</button>`;
  }).join("");
  $("grid").innerHTML = PRODUCTS.map((product, index) => {
    const matchesText = product.name.en.toLocaleLowerCase().includes(query) || product.name.hi.toLocaleLowerCase().includes(query);
    return (category === "All" || product.category === category) && matchesText
      ? `<div class="item" style="--h:${index * 47 % 360}"><span>${image(product.emoji)}</span><h3>${productName(product)}</h3><div class="buy"><b>₹${product.price}</b>${quantityControls(product)}</div></div>`
      : "";
  }).join("") || copy("noItems");
  updateCartPanel();
}

function openCart() {
  $("cartPanel").classList.add("open");
  $("cartOverlay").classList.add("open");
  $("cartPanel").setAttribute("aria-hidden", "false");
  $("closeCart").focus();
}

function closeCart() {
  $("cartPanel").classList.remove("open");
  $("cartOverlay").classList.remove("open");
  $("cartPanel").setAttribute("aria-hidden", "true");
  $("openCart").focus();
}

function sendWhatsApp(form, title, extra, status) {
  if (!/^91\d{10}$/.test(WHATSAPP)) {
    status.textContent = copy("numberMissing");
    return;
  }
  const text = [title, ...[...new FormData(form)].map(([key, value]) => `${key}: ${value}`), ...extra].join("\n");
  status.textContent = copy("whatsappReady");
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll(".areas").forEach(select => {
  select.innerHTML = `<option value="">Choose your area</option>` + AREAS.map(area => `<option>${area}</option>`).join("");
});
document.querySelectorAll(".orbit>*").forEach(element => {
  const src = IMAGE_PATHS[element.textContent];
  if (src) element.innerHTML = `<img src="${src}" alt="">`;
});

document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.id === "openCart" || target.id === "bar") openCart();
  if (target.id === "closeCart") closeCart();
  if (target.id === "clearCart") {
    cart = {};
    saveCart();
    draw();
  }
  if (target.id === "language") {
    const next = language === "en" ? "hi" : "en";
    try { localStorage.setItem("nukkadLanguage", next); } catch (error) { $("msg").textContent = copy("storageWarning"); }
    setLanguage(next);
  }
  if (target.dataset.category) {
    category = target.dataset.category;
    draw(true);
  }
  if (target.dataset.change) {
    const product = PRODUCTS.find(item => item.id === target.dataset.product);
    if (!product || (!product.inStock && Number(target.dataset.change) > 0)) return;
    cart[product.id] = (cart[product.id] || 0) + Number(target.dataset.change);
    if (cart[product.id] <= 0) delete cart[product.id];
    saveCart();
    if (Number(target.dataset.change) > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = target.getBoundingClientRect();
      const flying = document.createElement("div");
      flying.className = "fly";
      flying.innerHTML = image(product.emoji);
      flying.style.left = `${rect.left}px`;
      flying.style.top = `${rect.top}px`;
      document.body.append(flying);
      flying.animate([{transform:"none"},{transform:`translate(${innerWidth / 2 - rect.left}px,${innerHeight - 60 - rect.top}px) scale(.3) rotate(360deg)`}], {duration:700,easing:"ease-in"}).onfinish = () => flying.remove();
      $("toast").textContent = copy("added");
      $("toast").classList.add("show");
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => $("toast").classList.remove("show"), 1200);
    }
    draw();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("cartPanel").classList.contains("open")) closeCart();
});
$("cartOverlay").addEventListener("click", closeCart);
$("search").addEventListener("input", () => draw());
$("order").addEventListener("submit", event => {
  event.preventDefault();
  const subtotal = itemSubtotal();
  if (!subtotal) { $("msg").textContent = copy("addItemsFirst"); return; }
  if (Object.keys(cart).some(id => !PRODUCTS.find(product => product.id === id).inStock)) { $("msg").textContent = copy("outOfStockCart"); return; }
  if (!configuredAmount(DELIVERY_CHARGE) || !configuredAmount(MINIMUM_ORDER)) { $("msg").textContent = copy("setupMissing"); return; }
  if (subtotal < Number(MINIMUM_ORDER)) { $("msg").textContent = copy("minOrderNotMet"); return; }
  const items = Object.entries(cart).map(([id, count]) => `${productName(PRODUCTS.find(product => product.id === id))} x ${count}`);
  const extra = ["Items:", ...items, `Delivery: ₹${Number(DELIVERY_CHARGE)}`, `Total: ₹${subtotal + Number(DELIVERY_CHARGE)}`];
  sendWhatsApp(event.target, "New order", extra, $("msg"));
});
$("store").addEventListener("submit", event => {
  event.preventDefault();
  sendWhatsApp(event.target, copy("storeRequestTitle"), [], $("smsg"));
});

// Keep customer details on this device for faster reorders.
const customerFields = [...$("order").elements].filter(element => element.name);
try {
  const savedDetails = JSON.parse(localStorage.getItem("nukkad") || "{}");
  customerFields.forEach(field => { if (savedDetails[field.name]) field.value = savedDetails[field.name]; });
} catch (error) {
  $("msg").textContent = "Saved customer details could not be read.";
}
$("order").addEventListener("submit", () => {
  try {
    localStorage.setItem("nukkad", JSON.stringify(Object.fromEntries(customerFields.map(field => [field.name, field.value]))));
  } catch (error) {
    $("msg").textContent = copy("storageWarning");
  }
});

setLanguage(language);
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.remove("hide");
    observer.unobserve(entry.target);
  }
}));
document.querySelectorAll("main h2, .steps, form").forEach(element => {
  element.classList.add("hide");
  observer.observe(element);
});
