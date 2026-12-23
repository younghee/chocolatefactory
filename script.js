"use strict";

/* =====================================================================
   1. 데이터 — 나중에 데이터베이스 테이블로 옮길 부분입니다.
   ===================================================================== */

// 상품 분류
const CATEGORIES = ["판초콜릿", "트러플", "견과초콜릿", "핫초코"];

// 상품
const PRODUCTS = [
  {
    id: 1, name: "카카오 70% 다크 판초콜릿", category: "판초콜릿", price: 8900, stock: 40,
    weight: "100g", allergy: "대두", image: "img/product-1.jpg",
    description: "단맛을 줄이고 카카오 향을 살린 판초콜릿입니다. 한 칸씩 똑 부러뜨려 천천히 녹여 드세요."
  },
  {
    id: 2, name: "말차 판초콜릿", category: "판초콜릿", price: 9500, stock: 30,
    weight: "100g", allergy: "우유, 대두", image: "img/product-2.jpg",
    description: "화이트초콜릿에 말차 가루를 넉넉히 넣었습니다. 첫맛은 부드럽고 끝맛은 쌉싸름합니다."
  },
  {
    id: 3, name: "피스타치오 트러플 3구", category: "트러플", price: 9900, stock: 25,
    weight: "45g", allergy: "우유, 대두, 피스타치오", image: "img/product-3.jpg",
    description: "부드러운 속을 다크초콜릿으로 감싸고 잘게 부순 피스타치오를 굴려 입혔습니다."
  },
  {
    id: 4, name: "코코아 트러플 9구", category: "트러플", price: 18000, stock: 20,
    weight: "135g", allergy: "우유, 대두", image: "img/product-4.jpg",
    description: "코코아 가루를 듬뿍 묻힌 기본 트러플입니다. 상온에 10분 두면 속이 더 부드러워집니다."
  },
  {
    id: 5, name: "통아몬드 초콜릿", category: "견과초콜릿", price: 12000, stock: 35,
    weight: "200g", allergy: "우유, 대두, 아몬드", image: "img/product-5.jpg",
    description: "구운 통아몬드에 밀크와 다크 초콜릿을 입혔습니다. 한 봉지에 두 가지 맛이 섞여 있습니다."
  },
  {
    id: 6, name: "헤이즐넛 조각 초콜릿", category: "견과초콜릿", price: 13500, stock: 5,
    weight: "180g", allergy: "우유, 대두, 헤이즐넛", image: "img/product-6.jpg",
    description: "헤이즐넛을 통째로 올려 굳힌 뒤 손으로 큼직하게 쪼갰습니다. 조각마다 모양이 다릅니다."
  },
  {
    id: 7, name: "크림 핫초코", category: "핫초코", price: 14000, stock: 30,
    weight: "가루 250g, 약 10잔", allergy: "우유, 대두", image: "img/product-7.jpg",
    description: "따뜻한 우유에 두 숟갈이면 진한 핫초코가 됩니다. 크림을 올리면 사진처럼 즐길 수 있습니다."
  },
  {
    id: 8, name: "마시멜로 핫초코 세트", category: "핫초코", price: 16500, stock: 25,
    weight: "가루 200g + 마시멜로 80g", allergy: "우유, 대두", image: "img/product-8.jpg",
    description: "핫초코 가루와 마시멜로를 함께 담았습니다. 뜨거울 때 올리면 겉부터 천천히 녹습니다."
  }
];

// 회원 등급 — minSpent: 이 금액 이상 결제하면 등급이 됩니다. rate: 적립률(%)
const GRADES = [
  { id: 1, name: "카카오 씨앗", minSpent: 0, rate: 1 },
  { id: 2, name: "카카오 새싹", minSpent: 50000, rate: 3 },
  { id: 3, name: "카카오 열매", minSpent: 150000, rate: 5 },
  { id: 4, name: "초콜릿 장인", minSpent: 300000, rate: 7 }
];

// 첫 화면 슬라이드 — tone: 사진 바탕색(green / tan)
const SLIDES = [
  {
    image: "img/slide-1.jpg", tone: "green", alt: "컨베이어 벨트 위의 봉봉 초콜릿에 녹인 초콜릿을 붓는 모습",
    title: "공장에서 방금 나온 초콜릿", text: "판초콜릿부터 핫초코까지 여덟 가지를 만듭니다.",
    button: "초콜릿 모두 보기", link: "#/products"
  },
  {
    image: "img/slide-2.jpg", tone: "tan", alt: "겹쳐 쌓은 다크, 밀크, 말차 판초콜릿",
    title: "똑 부러지는 판초콜릿", text: "진한 다크와 쌉싸름한 말차 중에서 골라 보세요.",
    button: "판초콜릿 보기", link: "#/products?category=" + encodeURIComponent("판초콜릿")
  },
  {
    image: "img/slide-3.jpg", tone: "green", alt: "상자에 담긴 여러 가지 트러플",
    title: "한 입에 하나씩, 트러플", text: "코코아 가루와 피스타치오를 듬뿍 입혔습니다.",
    button: "트러플 보기", link: "#/products?category=" + encodeURIComponent("트러플")
  },
  {
    image: "img/slide-4.jpg", tone: "tan", alt: "마시멜로와 크림을 올린 핫초코 두 잔",
    title: "우유만 데우면 핫초코", text: "두 숟갈 넣고 저으면 끝입니다.",
    button: "핫초코 보기", link: "#/products?category=" + encodeURIComponent("핫초코")
  }
];

const SIGNUP_POINT = 3000;     // 가입 축하 포인트
const SLIDE_SECONDS = 6;       // 슬라이드가 바뀌는 간격(초)


/* =====================================================================
   2. 저장소 — 지금은 브라우저(localStorage)에 저장합니다.
      데이터베이스를 연결할 때 이 부분을 바꾸면 됩니다.
      테이블: members, carts, orders, pointLogs / 값 하나: session
   ===================================================================== */

const STORE_PREFIX = "charlie-choco:";
const memoryStore = {};        // 브라우저 저장이 막혀 있을 때 대신 쓰는 임시 저장소

const db = {
  read(table, fallback = []) {
    try {
      const raw = localStorage.getItem(STORE_PREFIX + table);
      return raw === null ? (memoryStore[table] ?? fallback) : JSON.parse(raw);
    } catch {
      return memoryStore[table] ?? fallback;
    }
  },
  write(table, value) {
    memoryStore[table] = value;
    try {
      localStorage.setItem(STORE_PREFIX + table, JSON.stringify(value));
    } catch { /* 저장이 막힌 브라우저에서는 창을 닫을 때까지만 유지됩니다 */ }
  }
};


/* =====================================================================
   3. 공통 도구
   ===================================================================== */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0);

// 회원이 입력한 글자를 화면에 안전하게 넣기 위한 처리
const esc = (text) => String(text).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const formatDate = (iso) => new Date(iso).toLocaleString("ko-KR",
  { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

let toastTimer;
function toast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 2600);
}

function setErrors(form, errors) {
  $$("[data-error]", form).forEach((el) => {
    const key = el.dataset.error;
    el.textContent = errors[key] || "";
    const input = form.elements[key];
    if (input) input.setAttribute("aria-invalid", errors[key] ? "true" : "false");
  });
  const first = Object.keys(errors).find((key) => form.elements[key]);
  if (first) form.elements[first].focus();
}


/* =====================================================================
   4. 회원
   ===================================================================== */

function currentMember() {
  const id = db.read("session", null);
  return id ? db.read("members").find((m) => m.id === id) || null : null;
}

// 비밀번호는 원래 글자 대신 되돌릴 수 없는 값으로 바꿔 저장합니다.
async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("이 주소에서는 가입과 로그인을 할 수 없습니다. https:// 로 시작하는 주소로 열어 주세요.");
  }
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100000 }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function signUp({ name, email, password }) {
  const salt = newId();
  const passwordHash = await hashPassword(password, salt);
  const members = db.read("members");
  if (members.some((m) => m.email === email)) return { error: "이미 가입한 이메일입니다. 로그인해 주세요." };
  const member = { id: newId(), name, email, salt, passwordHash, joinedAt: new Date().toISOString() };
  db.write("members", [...members, member]);
  addPoint(member.id, SIGNUP_POINT, "회원가입 축하");
  startSession(member.id);
  return { member };
}

async function logIn(email, password) {
  const member = db.read("members").find((m) => m.email === email);
  const hash = await hashPassword(password, member ? member.salt : "none");
  if (!member || member.passwordHash !== hash) return { error: "이메일 또는 비밀번호가 맞지 않습니다." };
  startSession(member.id);
  return { member };
}

function startSession(memberId) {
  const guestItems = db.read("carts").filter((row) => row.memberId === "guest");
  db.write("session", memberId);
  // 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다.
  guestItems.forEach((row) => addToCart(row.productId, row.qty));
  db.write("carts", db.read("carts").filter((row) => row.memberId !== "guest"));
}

function logOut() {
  db.write("session", null);
}


/* =====================================================================
   5. 포인트 · 등급
   ===================================================================== */

function addPoint(memberId, amount, reason, orderId = null) {
  if (!amount) return;
  db.write("pointLogs", [...db.read("pointLogs"),
    { id: newId(), memberId, amount, reason, orderId, createdAt: new Date().toISOString() }]);
}

const pointLogsOf = (memberId) => db.read("pointLogs").filter((log) => log.memberId === memberId);
const pointBalance = (memberId) => sum(pointLogsOf(memberId), (log) => log.amount);
const ordersOf = (memberId) => db.read("orders").filter((order) => order.memberId === memberId);
const totalSpent = (memberId) => sum(ordersOf(memberId), (order) => order.paid);
const gradeFor = (spent) => GRADES.filter((grade) => spent >= grade.minSpent).at(-1);
const earnedPoint = (paid, rate) => Math.floor(paid * rate / 100);


/* =====================================================================
   6. 상품 · 장바구니 · 주문
   ===================================================================== */

const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));

// 남은 재고 = 처음 재고 - 지금까지 주문한 수량
function stockLeft(productId) {
  const sold = sum(db.read("orders").flatMap((order) => order.items)
    .filter((item) => item.productId === productId), (item) => item.qty);
  return Math.max(0, findProduct(productId).stock - sold);
}

const cartOwner = () => currentMember()?.id || "guest";

function cartItems() {
  const owner = cartOwner();
  return db.read("carts")
    .filter((row) => row.memberId === owner && findProduct(row.productId))
    .map((row) => ({ product: findProduct(row.productId), qty: row.qty, left: stockLeft(row.productId) }));
}

function setCartQty(productId, qty) {
  const owner = cartOwner();
  const rows = db.read("carts");
  const row = rows.find((r) => r.memberId === owner && r.productId === productId);
  if (qty <= 0) {
    db.write("carts", rows.filter((r) => r !== row));
    return;
  }
  if (row) row.qty = qty;
  else rows.push({ memberId: owner, productId, qty });
  db.write("carts", rows);
}

// 실제로 담은 수량을 돌려줍니다. 재고보다 많이 담을 수 없습니다.
function addToCart(productId, qty) {
  const owner = cartOwner();
  const before = db.read("carts").find((r) => r.memberId === owner && r.productId === productId)?.qty || 0;
  const after = Math.min(before + qty, stockLeft(productId));
  if (after > before) setCartQty(productId, after);
  return Math.max(0, after - before);
}

function placeOrder(member, receiver, usePoint) {
  const items = cartItems();
  if (!items.length) return { error: "장바구니가 비어 있습니다." };
  const short = items.find((item) => item.qty > item.left);
  if (short) return { error: `${short.product.name}의 재고가 ${short.left}개 남았습니다. 장바구니에서 수량을 줄여 주세요.` };

  const subtotal = sum(items, (item) => item.product.price * item.qty);
  const usedPoint = Math.min(usePoint, pointBalance(member.id), subtotal);
  const paid = subtotal - usedPoint;
  const gradeBefore = gradeFor(totalSpent(member.id));
  const now = new Date();
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("");

  const order = {
    id: `${day}-${newId().slice(-6).toUpperCase()}`,
    memberId: member.id,
    items: items.map(({ product, qty }) => ({ productId: product.id, name: product.name, price: product.price, qty })),
    receiver, subtotal, usedPoint, paid,
    rate: gradeBefore.rate,
    earned: earnedPoint(paid, gradeBefore.rate),
    createdAt: now.toISOString()
  };
  db.write("orders", [...db.read("orders"), order]);
  addPoint(member.id, -usedPoint, "주문에 사용", order.id);
  addPoint(member.id, order.earned, `구매 적립 ${order.rate}%`, order.id);
  items.forEach((item) => setCartQty(item.product.id, 0));

  const gradeAfter = gradeFor(totalSpent(member.id));
  return { order, newGrade: gradeAfter.id > gradeBefore.id ? gradeAfter : null };
}


/* =====================================================================
   7. 화면 그리기
   ===================================================================== */

const categoryLink = (category) => category ? "#/products?category=" + encodeURIComponent(category) : "#/products";

function productCard(product) {
  const left = stockLeft(product.id);
  return `
    <li class="product-card">
      <a href="#/product/${product.id}">
        <img src="${product.image}" alt="" width="800" height="800" loading="lazy">
        <span class="card-name">${product.name}</span>
      </a>
      <div class="card-buy">
        <span class="price">${won(product.price)}</span>
        <button class="btn btn-small" type="button" data-action="add" data-id="${product.id}"
          aria-label="${product.name} 담기" ${left ? "" : "disabled"}>${left ? "담기" : "품절"}</button>
      </div>
    </li>`;
}

function gradeBar(currentId = null) {
  return GRADES.map((grade) => `
    <li class="piece ${currentId && grade.id <= currentId ? "filled" : ""}" ${grade.id === currentId ? 'aria-current="true"' : ""}>
      <span class="piece-name">${grade.name}</span>
      <strong>${grade.rate}% 적립</strong>
      <span class="piece-note">${grade.minSpent ? `누적 ${won(grade.minSpent)}부터` : "가입하면 바로"}</span>
    </li>`).join("");
}

const totalRow = (label, value, className = "") => `<div class="${className}"><dt>${label}</dt><dd>${value}</dd></div>`;

function stepper(id, qty, max, prefix) {
  return `
    <div class="stepper">
      <button type="button" data-action="${prefix}-minus" data-id="${id}" aria-label="수량 줄이기" ${qty <= 1 ? "disabled" : ""}>−</button>
      <input type="text" inputmode="numeric" value="${qty}" data-change="${prefix}-qty" data-id="${id}" aria-label="수량">
      <button type="button" data-action="${prefix}-plus" data-id="${id}" aria-label="수량 늘리기" ${qty >= max ? "disabled" : ""}>+</button>
    </div>`;
}

function renderHeader(route) {
  const member = currentMember();
  const count = sum(cartItems(), (item) => item.qty);
  $("#account-menu").innerHTML = (member
    ? `<a href="#/mypage">마이페이지</a><button type="button" class="wide-only" data-action="logout">로그아웃</button>`
    : `<a href="#/login">로그인</a><a href="#/signup">회원가입</a>`)
    + `<a class="cart-link" href="#/cart">장바구니 <b aria-label="${count}개">${count}</b></a>`;

  const active = route.view === "products" ? (route.query.get("category") || "") : null;
  $("#nav-list").innerHTML = ["", ...CATEGORIES].map((category) => `
    <li><a href="${categoryLink(category)}" ${active === category ? 'aria-current="page"' : ""}>${category || "전체"}</a></li>`).join("");
  $("#search-input").value = route.view === "products" ? route.query.get("q") || "" : "";
}

function renderHome() {
  $("#home-products").innerHTML = PRODUCTS.map(productCard).join("");
  $("#signup-point").textContent = point(SIGNUP_POINT);
  const member = currentMember();
  $("#home-grades").innerHTML = gradeBar(member ? gradeFor(totalSpent(member.id)).id : null);
}

function renderProducts(route) {
  const category = route.query.get("category") || "";
  const keyword = (route.query.get("q") || "").trim();
  const sort = route.query.get("sort") || "default";
  const squash = (text) => text.toLowerCase().replace(/\s+/g, "");

  const list = PRODUCTS.filter((p) =>
    (!category || p.category === category) &&
    (!keyword || squash(p.name + p.category).includes(squash(keyword))));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ko"));

  $("#products-title").textContent = keyword ? `'${keyword}' 검색 결과` : category || "초콜릿 전체";
  $("#category-filters").innerHTML = ["", ...CATEGORIES].map((c) =>
    `<button type="button" data-action="filter" data-category="${c}" aria-pressed="${c === category}">${c || "전체"}</button>`).join("");
  $("#sort-select").value = sort;
  $("#result-count").textContent = `상품 ${list.length}개`;
  $("#product-list").innerHTML = list.map(productCard).join("");

  const empty = $("#product-empty");
  empty.hidden = list.length > 0;
  empty.innerHTML = list.length ? "" : `
    <p>찾는 초콜릿이 없습니다. 다른 이름으로 검색하거나 전체 상품에서 골라 보세요.</p>
    <a class="btn btn-main" href="#/products">전체 상품 보기</a>`;
}

let detailQty = 1;
function renderProduct(route) {
  const product = findProduct(route.param);
  const box = $("#product-detail");
  if (!product) {
    box.innerHTML = `<div class="empty"><h1 tabindex="-1">없는 상품입니다</h1><p>주소가 잘못되었거나 판매가 끝난 상품입니다.</p>
      <a class="btn btn-main" href="#/products">전체 상품 보기</a></div>`;
    return;
  }
  const left = stockLeft(product.id);
  const member = currentMember();
  const rate = (member ? gradeFor(totalSpent(member.id)) : GRADES[0]).rate;
  detailQty = Math.max(1, Math.min(detailQty, left));

  box.innerHTML = `
    <div class="detail">
      <img src="${product.image}" alt="${product.name}" width="800" height="800">
      <div class="detail-info">
        <a class="text-link" href="${categoryLink(product.category)}">${product.category}</a>
        <h1 tabindex="-1">${product.name}</h1>
        <p class="detail-price">${won(product.price)}</p>
        <p class="detail-text">${product.description}</p>
        <dl class="facts">
          ${totalRow("용량", product.weight)}
          ${totalRow("알레르기 정보", product.allergy)}
          ${totalRow("재고", left ? (left <= 5 ? `${left}개 남음, 곧 품절` : `${left}개`) : "품절")}
          ${totalRow("적립", `${point(earnedPoint(product.price * detailQty, rate))} (${rate}%)`)}
        </dl>
        ${left ? `
        <div class="detail-qty">${stepper(product.id, detailQty, left, "detail")}
          <span>합계 <strong>${won(product.price * detailQty)}</strong></span></div>
        <div class="detail-buttons">
          <button class="btn btn-line" type="button" data-action="add-detail" data-id="${product.id}">장바구니에 담기</button>
          <button class="btn btn-main" type="button" data-action="buy-now" data-id="${product.id}">바로 구매</button>
        </div>` : `<p class="notice">지금은 품절입니다.</p>`}
      </div>
    </div>`;
}

function renderCart() {
  const items = cartItems();
  if (!items.length) {
    $("#cart-content").innerHTML = `<div class="empty"><p>아직 담은 초콜릿이 없습니다.</p>
      <a class="btn btn-main" href="#/products">초콜릿 보러 가기</a></div>`;
    return;
  }
  const total = sum(items, (item) => item.product.price * item.qty);
  const isShort = items.some((item) => item.qty > item.left);
  $("#cart-content").innerHTML = `
    <div class="split">
      <ul class="cart-list split-main">
        ${items.map(({ product, qty, left }) => `
          <li>
            <a class="cart-photo" href="#/product/${product.id}"><img src="${product.image}" alt="${product.name}" width="800" height="800"></a>
            <div class="cart-info">
              <a class="cart-name" href="#/product/${product.id}">${product.name}</a>
              <span class="cart-unit">${won(product.price)}</span>
              ${qty > left ? `<span class="error">${left ? `재고가 ${left}개뿐입니다. 수량을 줄여 주세요.` : "품절되었습니다. 삭제해 주세요."}</span>` : ""}
            </div>
            ${stepper(product.id, qty, left, "cart")}
            <strong class="cart-sum">${won(product.price * qty)}</strong>
            <button class="remove" type="button" data-action="cart-remove" data-id="${product.id}" aria-label="${product.name} 삭제">삭제</button>
          </li>`).join("")}
      </ul>
      <aside class="summary" aria-label="합계">
        <h2>합계</h2>
        <dl>
          ${totalRow("상품 수량", `${sum(items, (item) => item.qty)}개`)}
          ${totalRow("합계 금액", won(total), "grand")}
        </dl>
        <button class="btn btn-main btn-wide" type="button" data-action="go-checkout" ${isShort ? "disabled" : ""}>주문하기</button>
      </aside>
    </div>`;
}

function readUsePoint(member, subtotal) {
  const typed = Number($("#use-point").value.replace(/\D/g, "")) || 0;
  return Math.min(typed, pointBalance(member.id), subtotal);
}

function renderCheckout() {
  const member = currentMember();
  const items = cartItems();
  if (!items.length) { go("#/cart", true); return; }
  const form = $("#checkout-form");
  if (!form.elements.receiver.value) form.elements.receiver.value = member.name;
  $("#checkout-items").innerHTML = items.map(({ product, qty }) => `
    <li><img src="${product.image}" alt="" width="800" height="800"><span>${product.name}<small>${qty}개</small></span>
      <strong>${won(product.price * qty)}</strong></li>`).join("");
  $("#point-balance").textContent = `${point(pointBalance(member.id))} 있음`;
  renderCheckoutTotal();
}

function renderCheckoutTotal() {
  const member = currentMember();
  const subtotal = sum(cartItems(), (item) => item.product.price * item.qty);
  const used = readUsePoint(member, subtotal);
  const rate = gradeFor(totalSpent(member.id)).rate;
  $("#checkout-total").innerHTML =
    totalRow("상품 금액", won(subtotal)) +
    totalRow("포인트 사용", used ? "−" + point(used) : point(0)) +
    totalRow("결제 금액", won(subtotal - used), "grand") +
    totalRow(`적립 예정 (${rate}%)`, point(earnedPoint(subtotal - used, rate)));
}

let justOrdered = null;        // 방금 끝낸 주문이면 완료 인사를 보여 줍니다
function renderOrder(route) {
  const order = ordersOf(currentMember().id).find((o) => o.id === route.param);
  const box = $("#order-content");
  if (!order) {
    box.innerHTML = `<div class="empty"><h1 tabindex="-1">주문을 찾을 수 없습니다</h1>
      <a class="btn btn-main" href="#/mypage">마이페이지로 가기</a></div>`;
    return;
  }
  const done = justOrdered?.id === order.id ? justOrdered : null;
  box.innerHTML = `
    <h1 tabindex="-1">${done ? "주문이 끝났습니다" : "주문 상세"}</h1>
    ${done?.newGrade ? `<p class="notice">${done.newGrade.name} 등급이 되었습니다. 다음 주문부터 ${done.newGrade.rate}%가 적립됩니다.</p>` : ""}
    <dl class="facts">
      ${totalRow("주문 번호", order.id)}
      ${totalRow("주문한 때", formatDate(order.createdAt))}
      ${totalRow("받는 사람", `${esc(order.receiver.name)}, ${esc(order.receiver.phone)}`)}
      ${totalRow("주소", esc(order.receiver.address))}
    </dl>
    <ul class="mini-items">
      ${order.items.map((item) => `
        <li><img src="${findProduct(item.productId)?.image || "img/logo.svg"}" alt="" width="800" height="800"><span>${esc(item.name)}<small>${item.qty}개</small></span>
        <strong>${won(item.price * item.qty)}</strong></li>`).join("")}
    </ul>
    <dl class="totals">
      ${totalRow("상품 금액", won(order.subtotal))}
      ${totalRow("포인트 사용", order.usedPoint ? "−" + point(order.usedPoint) : point(0))}
      ${totalRow("결제 금액", won(order.paid), "grand")}
      ${totalRow(`적립 포인트 (${order.rate}%)`, point(order.earned))}
    </dl>
    <p class="notice">체험 결제라 실제로 결제되거나 배송되지 않습니다.</p>
    <div class="detail-buttons">
      <a class="btn btn-line" href="#/mypage">주문 내역 보기</a>
      <a class="btn btn-main" href="#/products">초콜릿 더 보기</a>
    </div>`;
}

function renderMypage() {
  const member = currentMember();
  const spent = totalSpent(member.id);
  const grade = gradeFor(spent);
  const next = GRADES.find((g) => g.minSpent > spent);
  const orders = ordersOf(member.id).reverse();
  const logs = pointLogsOf(member.id).reverse();

  $("#mypage-content").innerHTML = `
    <div class="block-head">
      <h1 tabindex="-1">${esc(member.name)}님의 마이페이지</h1>
      <button class="btn btn-line" type="button" data-action="logout">로그아웃</button>
    </div>
    <p class="muted">${esc(member.email)}</p>

    <div class="my-top">
      <div><span>보유 포인트</span><strong id="my-point">${point(pointBalance(member.id))}</strong></div>
      <div><span>회원 등급</span><strong id="my-grade">${grade.name}</strong></div>
      <div><span>누적 결제</span><strong>${won(spent)}</strong></div>
    </div>
    <ol class="grade-bar on-light">${gradeBar(grade.id)}</ol>
    <p class="next-grade">${next
      ? `${won(next.minSpent - spent)} 더 결제하면 ${next.name} 등급이 되고 ${next.rate}%가 적립됩니다.`
      : `가장 높은 등급입니다. 모든 주문에 ${grade.rate}%가 적립됩니다.`}</p>

    <h2>주문 내역</h2>
    ${orders.length ? `<ul class="order-list">${orders.map((order) => `
      <li><a href="#/order/${order.id}">
        <span class="order-name">${esc(order.items[0].name)}${order.items.length > 1 ? ` 외 ${order.items.length - 1}종` : ""}</span>
        <span class="muted">${formatDate(order.createdAt)}</span>
        <strong>${won(order.paid)}</strong>
      </a></li>`).join("")}</ul>`
      : `<div class="empty"><p>아직 주문한 내역이 없습니다.</p><a class="btn btn-main" href="#/products">초콜릿 보러 가기</a></div>`}

    <h2>포인트 내역</h2>
    <ul class="point-list">${logs.map((log) => `
      <li><span>${log.reason}</span><span class="muted">${formatDate(log.createdAt)}</span>
        <strong class="${log.amount < 0 ? "minus" : ""}">${log.amount < 0 ? "−" : "+"}${point(Math.abs(log.amount))}</strong></li>`).join("")}</ul>`;
}


/* =====================================================================
   8. 화면 이동 — 주소의 # 뒤를 보고 알맞은 화면을 보여 줍니다.
   ===================================================================== */

const VIEWS = {
  home: { title: "", render: renderHome },
  products: { title: "초콜릿", render: renderProducts },
  product: { title: "상품", render: renderProduct },
  cart: { title: "장바구니", render: renderCart },
  checkout: { title: "체험 결제", render: renderCheckout, member: true },
  order: { title: "주문", render: renderOrder, member: true },
  login: { title: "로그인", guest: true },
  signup: { title: "회원가입", guest: true },
  mypage: { title: "마이페이지", render: renderMypage, member: true }
};

function readRoute() {
  const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [view, param = ""] = path.split("/");
  return { view: VIEWS[view] ? view : "home", param, query: new URLSearchParams(query) };
}

function go(hash, replace = false) {
  if (replace) { history.replaceState(null, "", hash); showRoute(); }
  else if (location.hash === hash) showRoute();
  else location.hash = hash;
}

// 로그인한 뒤 돌아갈 곳 (정해 둔 화면만 허용)
const afterLogin = () => readRoute().query.get("next") === "checkout" ? "#/checkout" : "#/mypage";

let lastPlace = null;
function showRoute() {
  const route = readRoute();
  const view = VIEWS[route.view];
  const member = currentMember();
  if (view.member && !member) return go("#/login" + (route.view === "checkout" ? "?next=checkout" : ""), true);
  if (view.guest && member) return go(afterLogin(), true);

  const place = route.view + "/" + route.param;
  const moved = place !== lastPlace;
  if (moved) {
    detailQty = 1;
    $$("form", $("main")).forEach((form) => { form.reset(); setErrors(form, {}); });
  }
  $$("[data-view]").forEach((section) => { section.hidden = section.dataset.view !== route.view; });
  const nextQuery = route.query.get("next") === "checkout" ? "?next=checkout" : "";
  $("#to-signup").href = "#/signup" + nextQuery;
  $("#to-login").href = "#/login" + nextQuery;

  renderHeader(route);
  view.render?.(route);
  if (readRoute().view !== route.view) return;   // 그리는 중에 다른 화면으로 옮겨진 경우

  const name = route.view === "product" ? findProduct(route.param)?.name || "없는 상품" : view.title;
  document.title = name ? `${name} | 찰리의초콜릿공장` : "찰리의초콜릿공장";
  if (moved) {
    window.scrollTo(0, 0);
    if (lastPlace !== null) $(`[data-view="${route.view}"] h1`)?.focus({ preventScroll: true });
  }
  lastPlace = place;
  route.view === "home" ? slider.start() : slider.stop();
}

// 화면을 옮기지 않고 지금 화면만 새로 그립니다. 누르던 버튼의 초점은 유지합니다.
function refresh() {
  const active = document.activeElement;
  const { action, change, id } = active?.dataset || {};
  const route = readRoute();
  renderHeader(route);
  VIEWS[route.view].render?.(route);
  if (id && (action || change)) {
    const same = $(`main [data-id="${id}"][${action ? `data-action="${action}"` : `data-change="${change}"`}]`);
    if (same && same.disabled) $("input", same.parentElement)?.focus();
    else same?.focus();
  }
}


/* =====================================================================
   9. 첫 화면 슬라이드
   ===================================================================== */

const slider = {
  index: 0,
  timer: null,
  paused: false,

  build() {
    $("#slides").innerHTML = SLIDES.map((slide, i) => `
      <article class="slide ${slide.tone}" aria-label="${SLIDES.length}장 중 ${i + 1}번째">
        <img src="${slide.image}" alt="${slide.alt}" width="1800" height="900">
        <div class="slide-text wrap">
          <h2>${slide.title}</h2>
          <p>${slide.text}</p>
          <a class="btn" href="${slide.link}">${slide.button}</a>
        </div>
      </article>`).join("");
    $("#slide-dots").innerHTML = SLIDES.map((slide, i) =>
      `<button type="button" class="dot" data-action="slide" data-index="${i}" aria-label="${i + 1}번째 사진: ${slide.title}"><i></i></button>`).join("")
      + `<button type="button" class="slide-pause" data-action="slide-pause">멈춤</button>`;
    $("#hero").style.setProperty("--slide-time", SLIDE_SECONDS + "s");
    this.show(0);
  },

  show(index) {
    this.index = (index + SLIDES.length) % SLIDES.length;
    $$(".slide").forEach((el, i) => {
      el.classList.toggle("on", i === this.index);
      el.inert = i !== this.index;
    });
    $("#hero").dataset.tone = SLIDES[this.index].tone;
    $$(".dot").forEach((el, i) => {
      el.classList.toggle("on", i === this.index);
      el.setAttribute("aria-current", i === this.index ? "true" : "false");
    });
  },

  start() {
    this.stop();
    if (this.paused) return;
    // 진행 표시를 처음부터 다시 채웁니다.
    const hero = $("#hero");
    hero.classList.remove("playing");
    void hero.offsetWidth;
    hero.classList.add("playing");
    this.timer = setTimeout(() => { this.show(this.index + 1); this.start(); }, SLIDE_SECONDS * 1000);
  },

  stop() {
    clearTimeout(this.timer);
    $("#hero").classList.remove("playing");
  },

  togglePause() {
    this.paused = !this.paused;
    $(".slide-pause").textContent = this.paused ? "재생" : "멈춤";
    this.paused ? this.stop() : this.start();
  }
};


/* =====================================================================
   10. 버튼 · 입력 처리
   ===================================================================== */

function addWithToast(productId, qty) {
  const added = addToCart(productId, qty);
  toast(added === 0 ? "재고만큼 이미 담았습니다."
    : added < qty ? `재고가 부족해 ${added}개만 담았습니다.` : "장바구니에 담았습니다.");
  refresh();
}

function changeCartQty(productId, qty) {
  const left = stockLeft(productId);
  if (qty > left) toast(`지금 살 수 있는 수량은 ${left}개입니다.`);
  setCartQty(productId, Math.max(1, Math.min(qty, left)));
  refresh();
}

function listQuery(changes) {
  const query = new URLSearchParams(readRoute().view === "products" ? readRoute().query : "");
  Object.entries(changes).forEach(([key, value]) => value ? query.set(key, value) : query.delete(key));
  const text = query.toString();
  return "#/products" + (text ? "?" + text : "");
}

const qtyInCart = (id) => cartItems().find((item) => item.product.id === id)?.qty || 1;

const ACTIONS = {
  "skip": () => $("#main").focus(),
  "add": (el, id) => addWithToast(id, 1),
  "add-detail": (el, id) => addWithToast(id, detailQty),
  "buy-now": (el, id) => { setCartQty(id, detailQty); go("#/checkout"); },
  "detail-minus": () => { detailQty -= 1; refresh(); },
  "detail-plus": () => { detailQty += 1; refresh(); },
  "cart-minus": (el, id) => changeCartQty(id, qtyInCart(id) - 1),
  "cart-plus": (el, id) => changeCartQty(id, qtyInCart(id) + 1),
  "cart-remove": (el, id) => {
    setCartQty(id, 0);
    refresh();
    toast("장바구니에서 삭제했습니다.");
    $('[data-view="cart"] h1').focus();
  },
  "go-checkout": () => go("#/checkout"),
  "filter": (el) => {
    go(listQuery({ category: el.dataset.category }));
  },
  "use-all-point": () => {
    const subtotal = sum(cartItems(), (item) => item.product.price * item.qty);
    $("#use-point").value = Math.min(pointBalance(currentMember().id), subtotal);
    renderCheckoutTotal();
  },
  "logout": () => { logOut(); toast("로그아웃했습니다."); go("#/"); },
  "slide": (el) => { slider.show(Number(el.dataset.index)); slider.start(); },
  "slide-pause": () => slider.togglePause()
};

document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  if (el.matches(".skip-link")) event.preventDefault();
  ACTIONS[el.dataset.action]?.(el, Number(el.dataset.id));
});

document.addEventListener("change", (event) => {
  const el = event.target;
  const qty = Number(String(el.value).replace(/\D/g, "")) || 1;
  if (el.dataset.change === "cart-qty") changeCartQty(Number(el.dataset.id), qty);
  if (el.dataset.change === "detail-qty") {
    detailQty = Math.max(1, Math.min(qty, stockLeft(Number(el.dataset.id))));
    refresh();
  }
  if (el.id === "sort-select") go(listQuery({ sort: el.value === "default" ? "" : el.value }));
  if (el.id === "use-point") {
    const subtotal = sum(cartItems(), (item) => item.product.price * item.qty);
    el.value = readUsePoint(currentMember(), subtotal);
    renderCheckoutTotal();
  }
});

$("#use-point").addEventListener("input", renderCheckoutTotal);

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const keyword = $("#search-input").value.trim();
  go(keyword ? "#/products?q=" + encodeURIComponent(keyword) : "#/products");
});

// 처리하는 동안 버튼을 잠가 두 번 눌리지 않게 합니다.
async function withLock(form, work) {
  const button = $('[type="submit"]', form);
  if (button.disabled) return;
  button.disabled = true;
  try { await work(); }
  catch (error) { setErrors(form, { form: error.message }); }
  finally { button.disabled = false; }
}

$("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const { name, email, password, password2 } = Object.fromEntries(new FormData(form));
  const errors = {};
  if (!name.trim()) errors.name = "이름을 입력해 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "이메일을 name@example.com 형태로 입력해 주세요.";
  if (password.length < 8) errors.password = "비밀번호를 8자 이상 입력해 주세요.";
  if (!errors.password && password !== password2) errors.password2 = "비밀번호가 서로 다릅니다. 다시 입력해 주세요.";
  setErrors(form, errors);
  if (Object.keys(errors).length) return;

  withLock(form, async () => {
    const result = await signUp({ name: name.trim(), email: email.trim().toLowerCase(), password });
    if (result.error) return setErrors(form, { email: result.error });
    toast(`가입했습니다. ${point(SIGNUP_POINT)}를 드렸어요.`);
    go(afterLogin());
  });
});

$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const { email, password } = Object.fromEntries(new FormData(form));
  setErrors(form, {});
  if (!email.trim() || !password) return setErrors(form, { form: "이메일과 비밀번호를 모두 입력해 주세요." });

  withLock(form, async () => {
    const result = await logIn(email.trim().toLowerCase(), password);
    if (result.error) return setErrors(form, { form: result.error });
    toast(`${result.member.name}님, 반갑습니다.`);
    go(afterLogin());
  });
});

$("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const member = currentMember();
  if (!member) return go("#/login?next=checkout");
  const { receiver, phone, address } = Object.fromEntries(new FormData(form));
  const errors = {};
  if (!receiver.trim()) errors.receiver = "받는 사람 이름을 입력해 주세요.";
  if (!/^0\d{8,10}$/.test(phone.replace(/[\s-]/g, ""))) errors.phone = "연락처를 010-0000-0000 형태로 입력해 주세요.";
  if (!address.trim()) errors.address = "주소를 입력해 주세요.";
  setErrors(form, errors);
  if (Object.keys(errors).length) return;

  const subtotal = sum(cartItems(), (item) => item.product.price * item.qty);
  const result = placeOrder(member,
    { name: receiver.trim(), phone: phone.trim(), address: address.trim() }, readUsePoint(member, subtotal));
  if (result.error) return setErrors(form, { order: result.error });
  justOrdered = { id: result.order.id, newGrade: result.newGrade };
  go("#/order/" + result.order.id, true);
});

window.addEventListener("hashchange", showRoute);

// 다른 탭에서 담거나 로그아웃하면 이 탭에도 반영합니다.
window.addEventListener("storage", (event) => {
  if (event.key === null || event.key.startsWith(STORE_PREFIX)) showRoute();
});


/* =====================================================================
   11. 시작
   ===================================================================== */

slider.build();
showRoute();
