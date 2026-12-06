(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const money = (n) => n.toLocaleString("tr-TR") + " " + AYARLAR.paraBirimi;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const waLink = (text) => `https://wa.me/${AYARLAR.whatsapp}?text=${encodeURIComponent(text)}`;
  const HAZIRLIK = !!AYARLAR.hazirlik;
  const fullName = (p) => (p.isim ? `${p.tur} “${p.isim}”` : p.tur);
  const product = (id) => URUNLER.find((p) => p.id === id);

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // ---------- Modallar ----------
  function openModal(el) { el.classList.add("show"); document.body.style.overflow = "hidden"; }
  function closeModals() {
    document.querySelectorAll(".modal.show").forEach((m) => m.classList.remove("show"));
    document.body.style.overflow = "";
  }
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModals(); });
  });

  // ---------- Ürün kartı ----------
  function productCard(p) {
    const out = p.stok <= 0;
    const tag = out ? `<span class="tag out">Tükendi</span>` : p.stok <= 3 ? `<span class="tag">Son ${p.stok} adet</span>` : "";
    const btn = HAZIRLIK
      ? `<span class="more-link">İncele →</span>`
      : `<button class="btn btn-primary add-btn" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Tükendi" : "Sepete ekle"}</button>`;
    return `
      <article class="product" data-open="${p.id}" tabindex="0" aria-label="${esc(fullName(p))}">
        <div class="product-img">${p.gorsel ? `<img src="${esc(p.gorsel)}" alt="${esc(fullName(p))}" loading="lazy">` : ""}${tag}</div>
        <div class="product-body">
          <span class="product-type">${esc(p.tur)}</span>
          <h3 class="product-name">${esc(p.isim || p.tur)}</h3>
          <p class="product-desc">${esc(p.ozet)}</p>
          <div class="product-foot"><span class="price">${money(p.fiyat)}</span>${btn}</div>
        </div>
      </article>`;
  }

  // ---------- Ürün detayı ----------
  const pm = $("#productModal");
  function openProduct(id) {
    const p = product(id);
    if (!p) return;
    const out = p.stok <= 0;
    $("#pmImage").style.backgroundImage = p.gorsel ? `url("${p.gorsel}")` : "";
    $("#pmCat").textContent = p.kategori;
    $("#pmTitle").textContent = fullName(p);
    $("#pmPrice").textContent = money(p.fiyat);
    $("#pmStory").textContent = p.hikaye || p.ozet || "";
    $("#pmSpecs").innerHTML = Object.entries(p.icerik || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    $("#pmSpecs").hidden = !p.icerik;
    $("#pmAction").innerHTML = HAZIRLIK
      ? `<button class="btn btn-block" disabled>Çok yakında satışta</button>`
      : `<button class="btn btn-primary btn-block" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Tükendi" : "Sepete ekle"}</button>`;
    openModal(pm);
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { e.stopPropagation(); addToCart(add.dataset.add); return; }
    const card = e.target.closest("[data-open]");
    if (card) openProduct(card.dataset.open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches?.("[data-open]")) openProduct(e.target.dataset.open);
    if (e.key === "Escape") { closeCart(); closeModals(); }
  });

  // ---------- Koleksiyon kartları ----------
  $("#catRow").innerHTML = KATEGORILER.map((k) => `
    <button class="cat-card" data-cat-go="${esc(k.ad)}">
      <img src="${esc(k.gorsel)}" alt="" loading="lazy">
      <div class="cat-foot"><span>${esc(k.kisa || k.ad)}</span><span class="round-arrow">→</span></div>
    </button>`).join("");

  // ---------- Öne çıkan koleksiyon ----------
  $("#fbEtiket").textContent = KOLEKSIYON.etiket;
  $("#fbBaslik").textContent = KOLEKSIYON.baslik;
  $("#fbMetin").textContent = KOLEKSIYON.metin;
  $("#heroKoleksiyon").textContent = KOLEKSIYON.baslik;
  $("#featureBanner").style.backgroundImage = `url("${KOLEKSIYON.gorsel}")`;

  // ---------- Seçkiler ----------
  $("#pickRow").innerHTML = URUNLER.filter((p) => p.oneCikan).slice(0, 5).map(productCard).join("");

  // ---------- Mağaza + filtre ----------
  // filtre: null = tümü, { ad, kategoriler } = seçili
  let filtre = null;

  function renderFilters() {
    const used = new Set(URUNLER.map((p) => p.kategori));
    const cats = KATEGORILER.filter((k) => used.has(k.ad));
    const isActive = (ad) => filtre && filtre.ad === ad;
    let html = `<button class="chip ${!filtre ? "active" : ""}" data-filter="">Tümü</button>`;
    if (filtre && !cats.some((k) => k.ad === filtre.ad)) {
      html += `<button class="chip active" data-filter="${esc(filtre.ad)}">${esc(filtre.ad)}</button>`;
    }
    html += cats.map((k) => `<button class="chip ${isActive(k.ad) ? "active" : ""}" data-filter="${esc(k.ad)}">${esc(k.kisa || k.ad)}</button>`).join("");
    $("#filters").innerHTML = html;
  }

  function renderProducts() {
    const list = filtre ? URUNLER.filter((p) => filtre.kategoriler.includes(p.kategori)) : URUNLER;
    $("#productGrid").innerHTML = list.map(productCard).join("") || `<p class="empty">Bu koleksiyonda henüz ürün yok.</p>`;
  }

  function setFilter(f, scroll) {
    filtre = f;
    renderFilters();
    renderProducts();
    if (scroll) $("#magaza").scrollIntoView({ behavior: "smooth" });
  }

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    const ad = b.dataset.filter;
    setFilter(ad ? { ad, kategoriler: [ad] } : null);
  });
  $("#catRow").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat-go]");
    if (b) setFilter({ ad: b.dataset.catGo, kategoriler: [b.dataset.catGo] }, true);
  });
  $("#fbBtn").addEventListener("click", () => setFilter({ ad: KOLEKSIYON.baslik, kategoriler: KOLEKSIYON.kategoriler }, true));

  // ---------- Workshoplar ----------
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const parseDate = (d) => { const [y, m, g] = d.split("-").map(Number); return new Date(y, m - 1, g); };

  function workshopCard(w, past) {
    const d = parseDate(w.tarih);
    const full = w.kalan <= 0;
    const low = !full && w.kalan <= 3;
    const seats = past ? "" : full
      ? `<span class="seats full">Kontenjan dolu</span>`
      : `<span class="seats ${low ? "low" : ""}">${low ? "Son " : ""}${w.kalan} yer</span>`;
    const btn = past ? "" : HAZIRLIK
      ? `<button class="btn btn-sm" disabled>Çok yakında</button>`
      : full
        ? `<button class="btn btn-ghost btn-sm" data-waitlist="${w.id}">Bekleme listesi</button>`
        : `<button class="btn btn-primary btn-sm" data-signup="${w.id}">Kayıt ol</button>`;
    const meta = [`${GUNLER[d.getDay()]}, ${esc(w.saat)}`, esc(w.sure), w.egitmen ? `Eğitmen: ${esc(w.egitmen)}` : ""].filter(Boolean);
    return `
      <article class="workshop">
        <div class="date-badge"><span class="day">${d.getDate()}</span><span class="month">${AYLAR[d.getMonth()]}</span></div>
        <div>
          <h3>${esc(w.ad)}</h3>
          <div class="meta">${meta.map((m) => `<span>${m}</span>`).join("")}</div>
          <p class="desc">${esc(w.aciklama)}</p>
        </div>
        <div class="workshop-side"><span class="price">${money(w.fiyat)}</span>${seats}${btn}</div>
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

  // ---------- Workshop kaydı ----------
  let activeWorkshop = null;
  const signupModal = $("#modal");
  function openSignup(w, waitlist) {
    activeWorkshop = { ...w, waitlist };
    const d = parseDate(w.tarih);
    $("#modalTitle").textContent = w.ad;
    $("#modalMeta").textContent = `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}, ${w.saat} · ${money(w.fiyat)}${waitlist ? " · Bekleme listesi" : ""}`;
    $("#signupForm [name=kisi]").max = waitlist ? "" : w.kalan;
    openModal(signupModal);
    setTimeout(() => $("#signupForm [name=ad]").focus(), 50);
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-signup]");
    const wl = e.target.closest("[data-waitlist]");
    if (s) openSignup(WORKSHOPLAR.find((w) => w.id === s.dataset.signup), false);
    if (wl) openSignup(WORKSHOPLAR.find((w) => w.id === wl.dataset.waitlist), true);
  });
  $("#signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const w = activeWorkshop;
    const lines = [
      `Merhaba, ${w.waitlist ? "bekleme listesine yazılmak" : "kayıt olmak"} istiyorum.`, ``,
      `Workshop: ${w.ad}`, `Tarih: ${w.tarih} ${w.saat}`,
      `Ad Soyad: ${f.get("ad")}`, `Telefon: ${f.get("tel")}`, `Kişi sayısı: ${f.get("kisi")}`,
    ];
    if (f.get("not")) lines.push(`Not: ${f.get("not")}`);
    window.open(waLink(lines.join("\n")), "_blank");
    e.target.reset();
    closeModals();
    toast("WhatsApp açılıyor…");
  });

  // ---------- Sepet ----------
  const CART_KEY = "sadesanat-sepet";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
  for (const id in cart) if (!product(id)) delete cart[id];
  const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  function addToCart(id) {
    if (HAZIRLIK) return;
    const p = product(id);
    const cur = cart[id] || 0;
    if (cur >= p.stok) { toast("Stokta bu kadar ürün yok"); return; }
    cart[id] = cur + 1;
    save(); renderCart();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    toast(`${fullName(p)} sepete eklendi`);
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
          <div class="cart-thumb" ${p.gorsel ? `style="background-image:url('${esc(p.gorsel)}')"` : ""}></div>
          <div>
            <h4>${esc(fullName(p))}</h4>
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
  function closeCart() { drawer.classList.remove("open"); overlay.classList.remove("show"); }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("[data-qty]");
    if (b) changeQty(b.dataset.qty, Number(b.dataset.d));
  });
  $("#checkoutBtn").addEventListener("click", () => {
    const ids = Object.keys(cart);
    if (!ids.length) return;
    const total = ids.reduce((s, id) => s + cart[id] * product(id).fiyat, 0);
    const lines = ["Merhaba, aşağıdaki ürünleri sipariş etmek istiyorum:", ""];
    ids.forEach((id) => { const p = product(id); lines.push(`• ${fullName(p)} × ${cart[id]} = ${money(p.fiyat * cart[id])}`); });
    lines.push("", `Toplam: ${money(total)}`);
    window.open(waLink(lines.join("\n")), "_blank");
  });

  // ---------- Diğer ----------
  const nav = $("#nav");
  $("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    // Not: Gerçek bülten için bu formu Mailchimp / Brevo gibi bir servise bağlayın.
    $("#newsletterMsg").textContent = "Teşekkürler! Listeye eklendiniz.";
    e.target.reset();
  });

  if (HAZIRLIK) {
    const bar = document.createElement("div");
    bar.className = "notice-bar";
    bar.textContent = AYARLAR.hazirlikMetni;
    document.body.prepend(bar);
    $("#cartOpen").hidden = true;
    cart = {}; save();
  }

  const ig = `https://instagram.com/${encodeURIComponent(AYARLAR.instagram)}`;
  $("#igHeader").href = ig;
  $("#footerAddress").textContent = AYARLAR.adres;
  $("#footerHours").textContent = AYARLAR.calismaSaatleri;
  $("#footerCats").innerHTML = KATEGORILER.map((k) => `<li><a href="#magaza" data-cat-link="${esc(k.ad)}">${esc(k.ad)}</a></li>`).join("");
  $("#footerCats").addEventListener("click", (e) => {
    const a = e.target.closest("[data-cat-link]");
    if (a) { e.preventDefault(); setFilter({ ad: a.dataset.catLink, kategoriler: [a.dataset.catLink] }, true); }
  });
  $("#socials").innerHTML = `
    <a href="${ig}" target="_blank" rel="noopener" aria-label="Instagram"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
    <a href="https://wa.me/${AYARLAR.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z"/></svg></a>
    <a href="mailto:${esc(AYARLAR.eposta)}" aria-label="E-posta"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></a>`;
  $("#year").textContent = new Date().getFullYear();

  renderFilters();
  renderProducts();
  renderWorkshops();
  renderCart();
})();
