(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const money = (n) => n.toLocaleString("tr-TR") + " " + AYARLAR.paraBirimi;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const waLink = (text) => `https://wa.me/${AYARLAR.whatsapp}?text=${encodeURIComponent(text)}`;

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // ---------- Workshops ----------
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const parseDate = (d) => { const [y, m, g] = d.split("-").map(Number); return new Date(y, m - 1, g); };

  function workshopCard(w, past) {
    const d = parseDate(w.tarih);
    const full = w.kalan <= 0;
    const low = !full && w.kalan <= 3;
    const seats = past ? "" : full
      ? `<span class="seats full">Kontenjan dolu</span>`
      : `<span class="seats ${low ? "low" : ""}">${low ? "Son " : ""}${w.kalan} yer</span>`;
    const btn = past ? "" : AYARLAR.hazirlik
      ? `<button class="btn btn-ghost" disabled>Çok yakında</button>`
      : full
      ? `<button class="btn btn-ghost" data-waitlist="${w.id}">Bekleme listesi</button>`
      : `<button class="btn btn-primary" data-signup="${w.id}">Kayıt ol</button>`;
    return `
      <article class="workshop">
        <div class="date-badge" style="background:linear-gradient(150deg,${w.renk[0]},${w.renk[1]})">
          <span class="day">${d.getDate()}</span><span class="month">${AYLAR[d.getMonth()]}</span>
        </div>
        <div>
          <h3>${esc(w.ad)}</h3>
          <div class="meta">
            <span>${GUNLER[d.getDay()]}, ${esc(w.saat)}</span><span>${esc(w.sure)}</span><span>Eğitmen: ${esc(w.egitmen)}</span>
          </div>
          <p class="desc">${esc(w.aciklama)}</p>
        </div>
        <div class="workshop-side">
          <span class="price">${money(w.fiyat)}</span>${seats}${btn}
        </div>
      </article>`;
  }

  function renderWorkshops() {
    const sorted = [...WORKSHOPLAR].sort((a, b) => parseDate(a.tarih) - parseDate(b.tarih));
    const upcoming = sorted.filter((w) => parseDate(w.tarih) >= today);
    const past = sorted.filter((w) => parseDate(w.tarih) < today).reverse();
    $("#workshopList").innerHTML = upcoming.length
      ? upcoming.map((w) => workshopCard(w, false)).join("")
      : `<p class="empty">Şu an planlanmış workshop yok. Yenilerinden haberdar olmak için bültene abone olun.</p>`;
    $("#pastList").innerHTML = past.map((w) => workshopCard(w, true)).join("");
    $(".past").hidden = past.length === 0;
  }

  // ---------- Signup modal ----------
  let activeWorkshop = null;
  const modal = $("#modal");

  function openModal(w, waitlist) {
    activeWorkshop = { ...w, waitlist };
    const d = parseDate(w.tarih);
    $("#modalTitle").textContent = w.ad;
    $("#modalMeta").textContent = `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}, ${w.saat} · ${money(w.fiyat)}${waitlist ? " · Bekleme listesi" : ""}`;
    const kisi = $("#signupForm [name=kisi]");
    kisi.max = waitlist ? "" : w.kalan;
    modal.classList.add("show");
    setTimeout(() => $("#signupForm [name=ad]").focus(), 50);
  }
  function closeModal() { modal.classList.remove("show"); }

  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-signup]");
    const wl = e.target.closest("[data-waitlist]");
    if (s) openModal(WORKSHOPLAR.find((w) => w.id === s.dataset.signup), false);
    if (wl) openModal(WORKSHOPLAR.find((w) => w.id === wl.dataset.waitlist), true);
  });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  $("#signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const w = activeWorkshop;
    const lines = [
      `Merhaba, ${w.waitlist ? "bekleme listesine yazılmak" : "kayıt olmak"} istiyorum.`,
      ``,
      `Workshop: ${w.ad}`,
      `Tarih: ${w.tarih} ${w.saat}`,
      `Ad Soyad: ${f.get("ad")}`,
      `Telefon: ${f.get("tel")}`,
      `Kişi sayısı: ${f.get("kisi")}`,
    ];
    if (f.get("not")) lines.push(`Not: ${f.get("not")}`);
    window.open(waLink(lines.join("\n")), "_blank");
    e.target.reset();
    closeModal();
    toast("WhatsApp açılıyor…");
  });

  // ---------- Shop ----------
  let filter = "Tümü";

  function cover(p) {
    if (p.gorsel) return `<img src="${esc(p.gorsel)}" alt="${esc(p.ad)}" loading="lazy">`;
    return `<div class="shape" style="background:linear-gradient(160deg,${p.renk[0]},${p.renk[1]})"></div>`;
  }

  function renderFilters() {
    const used = new Set(URUNLER.map((p) => p.kategori));
    const cats = ["Tümü", ...KATEGORILER.filter((c) => used.has(c)), ...[...used].filter((c) => !KATEGORILER.includes(c))];
    $("#filters").innerHTML = cats.map((c) => `<button class="chip ${c === filter ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }

  function renderProducts() {
    const list = filter === "Tümü" ? URUNLER : URUNLER.filter((p) => p.kategori === filter);
    $("#productGrid").innerHTML = list.map((p) => {
      const out = p.stok <= 0;
      const tag = out ? `<span class="tag out">Tükendi</span>` : p.stok <= 3 ? `<span class="tag">Son ${p.stok} adet</span>` : "";
      return `
        <article class="product">
          <div class="product-img" style="background:${p.renk[0]}33">${cover(p)}${tag}</div>
          <div class="product-body">
            <h3>${esc(p.ad)}</h3>
            <p>${esc(p.aciklama)}</p>
            <div class="product-foot">
              <span class="price">${money(p.fiyat)}</span>
              ${AYARLAR.hazirlik
                ? `<button class="btn btn-ghost add-btn" disabled>Çok yakında</button>`
                : `<button class="btn btn-primary add-btn" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Tükendi" : "Sepete ekle"}</button>`}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    filter = b.dataset.cat;
    renderFilters();
    renderProducts();
  });

  // ---------- Cart ----------
  const CART_KEY = "sadesanat-sepet";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
  // Remove items that no longer exist
  for (const id in cart) if (!URUNLER.some((p) => p.id === id)) delete cart[id];

  const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
  const product = (id) => URUNLER.find((p) => p.id === id);

  function addToCart(id) {
    const p = product(id);
    const cur = cart[id] || 0;
    if (cur >= p.stok) { toast("Stokta bu kadar ürün yok"); return; }
    cart[id] = cur + 1;
    save(); renderCart();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    toast(`${p.ad} sepete eklendi`);
  }

  function changeQty(id, delta) {
    const p = product(id);
    const next = (cart[id] || 0) + delta;
    if (next > p.stok) { toast("Stokta bu kadar ürün yok"); return; }
    if (next <= 0) delete cart[id]; else cart[id] = next;
    save(); renderCart();
  }

  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    const total = ids.reduce((s, id) => s + cart[id] * product(id).fiyat, 0);
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = money(total);
    $("#checkoutBtn").disabled = count === 0;
    $("#cartItems").innerHTML = ids.length ? ids.map((id) => {
      const p = product(id);
      return `
        <div class="cart-item">
          <div class="cart-thumb" style="background:linear-gradient(150deg,${p.renk[0]},${p.renk[1]})${p.gorsel ? `;background-image:url('${esc(p.gorsel)}')` : ""}"></div>
          <div>
            <h4>${esc(p.ad)}</h4>
            <span class="unit">${money(p.fiyat)}</span>
            <div class="qty">
              <button data-qty="${id}" data-d="-1" aria-label="Azalt">−</button>
              <span>${cart[id]}</span>
              <button data-qty="${id}" data-d="1" aria-label="Arttır">+</button>
            </div>
          </div>
          <span class="line-total">${money(p.fiyat * cart[id])}</span>
        </div>`;
    }).join("") : `<p class="empty">Sepetiniz boş.</p>`;
  }

  const drawer = $("#cart"), overlay = $("#overlay");
  const openCart = () => { drawer.classList.add("open"); overlay.classList.add("show"); };
  const closeCart = () => { drawer.classList.remove("open"); overlay.classList.remove("show"); };

  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $("#productGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (b) addToCart(b.dataset.add);
  });
  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("[data-qty]");
    if (b) changeQty(b.dataset.qty, Number(b.dataset.d));
  });

  $("#checkoutBtn").addEventListener("click", () => {
    const ids = Object.keys(cart);
    if (!ids.length) return;
    const total = ids.reduce((s, id) => s + cart[id] * product(id).fiyat, 0);
    const lines = ["Merhaba, aşağıdaki ürünleri sipariş etmek istiyorum:", ""];
    ids.forEach((id) => { const p = product(id); lines.push(`• ${p.ad} × ${cart[id]} = ${money(p.fiyat * cart[id])}`); });
    lines.push("", `Toplam: ${money(total)}`);
    window.open(waLink(lines.join("\n")), "_blank");
  });

  // ---------- Misc ----------
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeModal(); } });

  const nav = $("#nav");
  $("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = e.target.querySelector("input").value;
    // Not: Gerçek bülten için bu formu Mailchimp / Brevo gibi bir servise bağlayın.
    $("#newsletterMsg").textContent = "Teşekkürler! Listeye eklendiniz.";
    e.target.reset();
    console.info("Bülten kaydı:", email);
  });

  if (AYARLAR.hazirlik) {
    const bar = document.createElement("div");
    bar.className = "notice-bar";
    bar.textContent = AYARLAR.hazirlikMetni;
    document.body.prepend(bar);
    $("#cartOpen").hidden = true;
    cart = {}; save();
  }

  $("#contactAddress").textContent = AYARLAR.adres;
  $("#contactLinks").innerHTML = `
    <a class="btn btn-primary" href="https://wa.me/${AYARLAR.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
    <a class="btn btn-ghost" href="https://instagram.com/${esc(AYARLAR.instagram)}" target="_blank" rel="noopener">Instagram</a>
    <a class="btn btn-ghost" href="mailto:${esc(AYARLAR.eposta)}">E-posta</a>`;
  $("#year").textContent = new Date().getFullYear();

  renderWorkshops();
  renderFilters();
  renderProducts();
  renderCart();
})();
