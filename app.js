const STORAGE_KEY = "ya-est-grut-cart";
const TELEGRAM_USERNAME = "Ilnara31011990";
const $ = (id) => document.getElementById(id);
const products = [...menu.shawarma, ...menu.snacks, ...menu.drinks];
const getProduct = (id) => products.find((p) => p.id === id);
const getAddon = (id) => menu.addons.find((a) => a.id === id);
const isShawarma = (id) => menu.shawarma.some((p) => p.id === id);
const formatPrice = (n) => n.toLocaleString("ru-RU") + " ₸";
const unitPrice = (item) =>
  getProduct(item.productId).price +
  item.addonIds.reduce((s, id) => s + getAddon(id).price, 0);
const getLineTotal = (item) => unitPrice(item) * item.quantity;
function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (
      !Array.isArray(data) ||
      !data.every(
        (i) =>
          i &&
          getProduct(i.productId) &&
          Number.isInteger(i.quantity) &&
          i.quantity > 0 &&
          i.quantity <= 99 &&
          Array.isArray(i.addonIds) &&
          new Set(i.addonIds).size === i.addonIds.length &&
          i.addonIds.every((id) => getAddon(id)) &&
          (isShawarma(i.productId) || !i.addonIds.length),
      )
    )
      throw Error("Invalid cart");
    const restored = data.map((i) => ({
      productId: i.productId,
      quantity: i.quantity,
      addonIds: [...i.addonIds].sort(),
    }));
    const keys = restored.map((i) => JSON.stringify([i.productId, i.addonIds]));
    if (new Set(keys).size !== keys.length) throw Error("Duplicate cart rows");
    return restored;
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    return [];
  }
}
let cart = loadCart();
const getCartTotal = () => cart.reduce((s, i) => s + getLineTotal(i), 0);
function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {}
}
function renderMenu() {
  for (const category of ["shawarma", "snacks", "drinks"]) {
    $(category + "-list").innerHTML = menu[category]
      .map(
        (p) => `
      <article class="product-card">
        <img class="product-card__image" src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-card__content">
          <h4 class="product-card__title">${p.name}</h4>
          <p class="product-card__description">${p.description}</p>
          ${category === "shawarma" ? `<div class="product-addons"><p class="product-addons__title">Добавки на выбор</p>${menu.addons.map((a) => `<label class="product-addon"><input type="checkbox" value="${a.id}">${a.name}<span class="product-addon__price">${a.price ? "+" : ""}${formatPrice(a.price)}</span></label>`).join("")}</div>` : ""}
          <div class="product-card__bottom"><span class="product-card__price">${formatPrice(p.price)}</span><button type="button" class="product-card__button" data-add="${p.id}">Добавить</button></div>
        </div>
      </article>`,
      )
      .join("");
  }
}
function renderCart() {
  $("cart-items").innerHTML = cart.length
    ? cart
        .map(
          (i, n) =>
            `<div class="cart-item"><div class="cart-item__info"><h4>${getProduct(i.productId).name}</h4><div class="cart-item__addons">${i.addonIds.map((id) => `<span class="cart-item__addon">${getAddon(id).name} (${formatPrice(getAddon(id).price)})</span>`).join("")}</div><p>${formatPrice(unitPrice(i))} / шт.</p><strong class="cart-item__line-total">${formatPrice(getLineTotal(i))}</strong></div><div class="cart-item__controls"><button type="button" data-change="-1" data-index="${n}" aria-label="Уменьшить">−</button><span>${i.quantity}</span><button type="button" data-change="1" data-index="${n}" aria-label="Увеличить">+</button></div><button type="button" class="cart-item__remove" data-remove="${n}">Удалить</button></div>`,
        )
        .join("")
    : '<p class="cart__empty">Пока здесь пусто. Добавь что-нибудь вкусное!</p>';
  $("cart-total").textContent = formatPrice(getCartTotal());
  $("mobile-count").textContent =
    "Товаров: " + cart.reduce((sum, item) => sum + item.quantity, 0);
  $("mobile-total").textContent = formatPrice(getCartTotal());
}
function refresh() {
  saveCart();
  renderCart();
}
function scrollToSection(id) {
  $(id).scrollIntoView({ behavior: "smooth" });
}
renderMenu();
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="mobile-cart-bar" id="mobile-cart-bar"><div class="mobile-cart-bar__info"><span id="mobile-count"></span><strong id="mobile-total"></strong></div><button type="button" class="mobile-cart-bar__button" id="mobile-cart-button">Корзина</button></div>',
);
renderCart();
$("header-order").onclick = $("hero-order").onclick = () =>
  scrollToSection("menu");
$("mobile-cart-button").onclick = () => scrollToSection("cart");
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-add")) {
    const productId = Number(b.dataset.add);
    const addonIds = [
      ...b.closest(".product-card").querySelectorAll("input:checked"),
    ]
      .map((x) => x.value)
      .sort();
    const existing = cart.find(
      (i) =>
        i.productId === productId &&
        JSON.stringify(i.addonIds) === JSON.stringify(addonIds),
    );
    if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
    else cart.push({ productId, addonIds, quantity: 1 });
    refresh();
    showMessage("Блюдо добавлено в корзину.");
  } else if (b.hasAttribute("data-change")) {
    const n = Number(b.dataset.index);
    if (!cart[n]) return;
    cart[n].quantity = Math.min(
      99,
      cart[n].quantity + Number(b.dataset.change),
    );
    if (cart[n].quantity <= 0) cart.splice(n, 1);
    refresh();
  } else if (b.hasAttribute("data-remove")) {
    cart.splice(Number(b.dataset.remove), 1);
    refresh();
  }
});
function showMessage(text) {
  if ($("checkout-message")) $("checkout-message").textContent = text;
}
function updateDeliveryFields() {
  const delivery = $("delivery-method").value === "delivery";
  $("address-field").hidden = !delivery;
  $("customer-address").required = delivery;
}
$("delivery-method").addEventListener("change", updateDeliveryFields);
updateDeliveryFields();
function validateOrder() {
  if (!cart.length) {
    showMessage("Корзина пустая. Сначала добавьте блюда.");
    return false;
  }
  if (!$("checkout-form").reportValidity()) return false;
  if (
    !$("customer-name").value.trim() ||
    ($("delivery-method").value === "delivery" &&
      !$("customer-address").value.trim())
  ) {
    showMessage("Заполните имя и адрес при доставке.");
    return false;
  }
  return true;
}
function buildOrderText() {
  const delivery = $("delivery-method").value === "delivery";
  return (
    "🔥 ЗАКАЗ — Я ЕСТЬ ГРУТ\n\n" +
    cart
      .map(
        (i, n) =>
          `${n + 1}. ${getProduct(i.productId).name}\nДобавки: ${i.addonIds.map((id) => getAddon(id).name + " (" + formatPrice(getAddon(id).price) + ")").join(", ") || "Без добавок"}\nКоличество: ${i.quantity}\nСумма: ${formatPrice(getLineTotal(i))}`,
      )
      .join("\n\n") +
    "\n\nОБЩАЯ СУММА: " +
    formatPrice(getCartTotal()) +
    "\nИМЯ: " +
    $("customer-name").value.trim() +
    "\nСПОСОБ ПОЛУЧЕНИЯ: " +
    (delivery
      ? "Доставка\nАДРЕС: " + $("customer-address").value.trim()
      : "Самовывоз") +
    "\nКОММЕНТАРИЙ: " +
    ($("order-comment").value.trim() || "Нет")
  );
}
$("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateOrder()) return;
  const url =
    "https://t.me/" +
    TELEGRAM_USERNAME +
    "?text=" +
    encodeURIComponent(buildOrderText());
  const w = window.open(url, "_blank");
  showMessage(
    w
      ? "Нажмите «Отправить» в Telegram. Если текст не появился, скопируйте заказ."
      : "Не удалось открыть Telegram. Скопируйте заказ.",
  );
});
// Один резервный элемент для копирования, если буфер обмена недоступен.
let copyFallbackField = null;
function removeCopyFallback() {
  if (copyFallbackField) {
    copyFallbackField.remove();
    copyFallbackField = null;
  }
}
$("copy-order-button").addEventListener("click", async () => {
  if (!validateOrder()) {
    removeCopyFallback();
    return;
  }
  const text = buildOrderText();
  try {
    await navigator.clipboard.writeText(text);
    removeCopyFallback();
  } catch {
    if (!copyFallbackField) {
      copyFallbackField = document.createElement("textarea");
      copyFallbackField.readOnly = true;
      copyFallbackField.rows = 7;
      copyFallbackField.setAttribute(
        "aria-label",
        "Текст заказа для ручного копирования",
      );
      copyFallbackField.style.cssText =
        "display:block;width:100%;margin-top:12px;padding:12px;background:#171717;color:#fff;border:1px solid #FFC928;border-radius:8px;resize:vertical;font:inherit;";
      $("checkout-form").append(copyFallbackField);
    }
    copyFallbackField.value = text;
    copyFallbackField.focus();
    copyFallbackField.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    if (!ok) {
      showMessage(
        "Текст заказа выделен. Нажмите Ctrl+C или скопируйте его вручную.",
      );
      return;
    }
    removeCopyFallback();
  }
  showMessage("Заказ скопирован. Вставьте его в Telegram.");
});
