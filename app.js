/* ============================================================
 * 2026–2027 首爾四天三夜跨年旅遊手冊 — 互動應用程式
 * ============================================================ */

(function () {
  const DATA = window.TRAVEL_DATA;
  const Sync = window.TravelSync;

  const UI = {
    activeTab: "flight-hotel",
    activeDayId: "day1", // 'day1'..'day4' | 'overview'
    summaryFilter: "all",
    expenseFilters: { status: "all", category: "all", payer: "all", search: "" },
    editingExpenseId: null,
    packingSubTab: "packing", // 'packing' | 'todos'
    packingCategory: "全部",
    checkinFilter: "all",
    editingPackingId: null,
    editingTodoId: null,
    unlockedArex: null,
    arexEncCache: null,
    arexError: "",
    shoppingArea: "seongsu",
    shoppingStopId: "s6"
  };

  try {
    const cachedArex = sessionStorage.getItem("seoul_2026_arex_unlocked");
    if (cachedArex) UI.unlockedArex = JSON.parse(cachedArex);
  } catch (e) {}

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function decryptArexBundle(password) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("目前瀏覽器不支援安全解密（請使用 HTTPS 或最新版瀏覽器）");
    }
    const url = DATA.TRIP_META.arexTicket.encryptedBundle;
    if (!UI.arexEncCache) {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("讀取加密車票檔失敗");
      UI.arexEncCache = await res.json();
    }
    const bundle = UI.arexEncCache;
    const salt = b64ToBytes(bundle.salt);
    const iv = b64ToBytes(bundle.iv);
    const ct = b64ToBytes(bundle.ct);
    const mac = b64ToBytes(bundle.mac);

    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
      "raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveBits"]
    );
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: bundle.iter, hash: "SHA-256" },
      baseKey,
      512
    );
    const dk = new Uint8Array(bits);
    const encKeyBytes = dk.slice(0, 32);
    const macKeyBytes = dk.slice(32, 64);

    const macKey = await crypto.subtle.importKey(
      "raw", macKeyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["verify"]
    );
    const macInput = new Uint8Array(iv.length + ct.length);
    macInput.set(iv, 0);
    macInput.set(ct, iv.length);
    const valid = await crypto.subtle.verify("HMAC", macKey, mac, macInput);
    if (!valid) {
      throw new Error("密碼不正確，請重新輸入");
    }

    const aesKey = await crypto.subtle.importKey(
      "raw", encKeyBytes, { name: "AES-CBC" }, false, ["decrypt"]
    );
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, aesKey, ct);
    const jsonText = new TextDecoder().decode(plainBuf);
    return JSON.parse(jsonText);
  }

  const MODE_ICONS = {
    flight: "✈️",
    arex: "🚄",
    subway: "🚇",
    bus: "🚌",
    taxi: "🚕",
    walk: "🚶"
  };

  const LINK_ICONS = {
    gmap: "📍",
    nmap: "🟢",
    route: "🧭",
    book: "🍽️",
    ticket: "🎟️",
    ig: "📷",
    yt: "▶️"
  };

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function formatMoney(amount, currency) {
    const num = Number(amount || 0);
    const fmt = Math.round(num).toLocaleString("zh-TW");
    const sym = { TWD: "NT$ ", KRW: "₩ ", USD: "US$ ", JPY: "¥ " }[currency] || (currency + " ");
    return sym + fmt;
  }

  function toTWD(amount, currency) {
    const rates = Sync.state.rates || DATA.TRIP_META.defaultRates;
    const rate = Number(rates[currency] || 1);
    return Number(amount || 0) * rate;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function openModal(title, html, onBind) {
    document.getElementById("modalTitle").textContent = title;
    const body = document.getElementById("modalBody");
    body.innerHTML = html;
    document.getElementById("modalBackdrop").classList.add("open");
    if (typeof onBind === "function") onBind(body);
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCap").textContent = caption || "";
    lb.classList.add("open");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
  }

  function getActive(col) {
    return (Sync.state[col] || []).filter((x) => x && !x._deleted);
  }

  function renderLinks(links) {
    if (!links || !links.length) return "";
    return `<div class="chip-row">${links.map((l) => {
      const ico = LINK_ICONS[l.type] || "🔗";
      const cls = l.type ? `type-${esc(l.type)}` : "";
      return `<a class="chip-link ${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${ico} ${esc(l.label)} ↗</a>`;
    }).join("")}</div>`;
  }

  function allCategories() {
    const set = new Set([...DATA.EXPENSE_CATEGORIES, ...(Sync.state.customCategories || [])]);
    getActive("expenses").forEach((e) => { if (e.category) set.add(e.category); });
    return Array.from(set);
  }

  /* ---------- Theme & Hero ---------- */
  function applyTheme(theme) {
    const t = theme || "caramel";
    document.body.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-dot").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === t);
    });
  }

  function renderHero() {
    const m = DATA.TRIP_META;
    const travelers = Sync.state.travelers || m.defaultTravelers;
    document.getElementById("heroTitle").textContent = m.title;
    document.getElementById("heroSubtitle").textContent = m.subtitle;
    document.getElementById("heroMetaRow").innerHTML = `
      <span class="meta-badge">📅 ${esc(m.dateRangeLabel)}</span>
      <span class="meta-badge">👥 ${m.adults} 位成人、${m.children} 位小孩（${esc(travelers.join("、"))}）</span>
      <span class="meta-badge">🏨 Unit M Hostel Myeongdong（3 晚）</span>
      <a class="meta-badge" href="${esc(m.sourceDocUrl)}" target="_blank" rel="noopener">📄 原始 Google Doc ↗</a>
    `;
  }

  function updateCountdown() {
    const target = new Date(DATA.TRIP_META.departureISO).getTime();
    const end = new Date(DATA.TRIP_META.returnISO).getTime();
    const now = Date.now();
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMins");
    const cap = document.getElementById("cdCaption");

    if (now < target) {
      const diff = target - now;
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      dEl.textContent = days;
      hEl.textContent = String(hours).padStart(2, "0");
      mEl.textContent = String(mins).padStart(2, "0");
      cap.textContent = "距離 12/31 11:05 桃園 T1 起飛";
    } else if (now <= end) {
      dEl.textContent = "GO";
      hEl.textContent = "✈";
      mEl.textContent = "❄";
      cap.textContent = "旅程進行中！祝首爾跨年玩得開心";
    } else {
      dEl.textContent = "✓";
      hEl.textContent = "♥";
      mEl.textContent = "☺";
      cap.textContent = "旅程圓滿結束，歡迎回顧打卡相簿";
    }
  }

  /* ---------- Tab Switching ---------- */
  function switchTab(tabId) {
    UI.activeTab = tabId;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
    document.querySelectorAll(".nav-btn, .mnav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    renderActiveTab();
    window.scrollTo({ top: Math.min(window.scrollY, 220), behavior: "smooth" });
  }

  function renderActiveTab() {
    switch (UI.activeTab) {
      case "flight-hotel": renderTabFlightHotel(); break;
      case "summary": renderTabSummary(); break;
      case "itinerary": renderTabItinerary(); break;
      case "expenses": renderTabExpenses(); break;
      case "packing": renderTabPacking(); break;
      case "checkins": renderTabCheckins(); break;
    }
  }

  /* ============================================================
   * Tab 1: 航班住宿 & AREX 車票
   * ============================================================ */
  function renderFlightCard(f, isInbound) {
    return `
      <div class="boarding-pass">
        <div class="bp-header ${isInbound ? "inbound" : ""}">
          <span>✈️ ${esc(f.direction)} · ${esc(f.date)}</span>
          <span>${esc(f.airline)} ${esc(f.code)}</span>
        </div>
        <div class="bp-body">
          <div class="bp-route">
            <div class="bp-port">
              <div class="code">${esc(f.fromCode)}</div>
              <div class="time">${esc(f.fromTime)}</div>
              <div class="airport">${esc(f.fromAirport)}</div>
            </div>
            <div class="bp-plane">
              <span>${esc(f.duration)}</span>
              <span class="bp-plane-line"></span>
              <span>直飛 ✈</span>
            </div>
            <div class="bp-port right">
              <div class="code">${esc(f.toCode)}</div>
              <div class="time">${esc(f.toTime)}</div>
              <div class="airport">${esc(f.toAirport)}</div>
            </div>
          </div>
          <div class="bp-tear"></div>
          <div class="bp-meta">
            <div><strong>備註：</strong>${esc(f.noteCode)}</div>
            <div style="margin-top:4px;">💡 ${esc(f.reminder)}</div>
          </div>
          ${renderLinks(f.links)}
        </div>
      </div>
    `;
  }

  function renderTabFlightHotel() {
    const m = DATA.TRIP_META;
    const customHotels = getActive("customHotels");
    const hotels = [...m.hotels, ...customHotels];
    const ax = m.arexTicket;

    const alertsHtml = m.urgentAlerts.map((a) => `
      <div class="alert-card tone-${esc(a.tone)}">
        <strong>${esc(a.title)}</strong>
        <div>${esc(a.text)} ${a.link ? `<a href="${esc(a.link.url)}" target="_blank" rel="noopener">${esc(a.link.label)} ↗</a>` : ""}</div>
        ${a.zoomImage ? `<div style="margin-top:6px;"><button class="btn btn-sm btn-primary" data-zoom="${esc(a.zoomImage)}" data-cap="${esc(a.zoomCaption || a.title)}" type="button">${esc(a.zoomLabel || "查看圖片 🔍")}</button></div>` : ""}
      </div>
    `).join("");

    const ac = m.arrivalCard;
    const arrivalCardHtml = ac ? `
      <div class="section-head">
        <h2>📝 韓國紙本入境卡填寫對照圖</h2>
        <span class="badge badge-warn">機上藍／黑筆英文大寫填寫</span>
      </div>
      <div class="card">
        <figure class="arrival-card-figure" data-zoom="${esc(ac.image)}" data-cap="${esc(ac.caption)}">
          <img class="arrival-card-img" src="${esc(ac.image)}" alt="${esc(ac.title)}">
          <figcaption class="arrival-card-hint">點擊圖片可放大全螢幕，機上抄寫更清楚 🔍</figcaption>
        </figure>
        <div class="arrival-copy-grid">
          <div class="arrival-copy-pill">
            <span class="ac-label">在韓地址 Address in Korea</span>
            <div class="ac-val">${esc(ac.addressCopy)}</div>
            <div><button class="btn btn-sm btn-primary" data-copy="${esc(ac.addressCopy)}" data-copy-label="在韓英文地址" type="button">📋 複製地址</button></div>
          </div>
          <div class="arrival-copy-pill">
            <span class="ac-label">在韓電話 Phone</span>
            <div class="ac-val">${esc(ac.phoneCopy)}</div>
            <div><button class="btn btn-sm" data-copy="${esc(ac.phoneCopy)}" data-copy-label="在韓聯絡電話" type="button">📋 複製電話</button></div>
          </div>
          <div class="arrival-copy-pill">
            <span class="ac-label">離境日期 Departure Date</span>
            <div class="ac-val">${esc(ac.departureDate)}</div>
          </div>
          <div class="arrival-copy-pill">
            <span class="ac-label">離境航班 Departure Flight</span>
            <div class="ac-val">${esc(ac.departureFlight)}</div>
            <div><button class="btn btn-sm" data-copy="${esc(ac.departureFlight)}" data-copy-label="離境航班 KE2027" type="button">📋 複製班號</button></div>
          </div>
        </div>
        <p class="arrival-card-note">💡 ${esc(ac.flightNote)}</p>
      </div>
    ` : "";

    const hotelsHtml = hotels.map((h, idx) => `
      <div class="card ${idx === 0 ? "card-tape" : ""}">
        <div class="hotel-card">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge badge-ok">${esc(h.status || "已確認")}</span>
              <span class="section-note">${esc(h.stayDates || "")}</span>
            </div>
            <h3 style="margin:2px 0 4px;font-size:1.3rem;">🏨 ${esc(h.name)}</h3>
            <div class="section-note">${esc(h.subtitle || "")}</div>
            <div class="hotel-hours">
              <div class="hour-pill"><span>入住時間 CHECK-IN</span><strong>${esc(h.checkIn || "待補")}</strong></div>
              <div class="hour-pill"><span>退房時間 CHECK-OUT</span><strong>${esc(h.checkOut || "待補")}</strong></div>
            </div>
            <ul class="stop-notes">
              ${(h.notes || []).map((n) => `<li>${esc(n)}</li>`).join("")}
            </ul>
            ${renderLinks(h.links)}
            ${h.isCustom ? `<div style="margin-top:10px;"><button class="btn btn-sm btn-danger" data-del-hotel="${esc(h.id)}" type="button">刪除此住宿</button></div>` : ""}
          </div>
          <div class="hotel-address-box">
            <span style="font-size:0.78rem;font-weight:800;color:var(--primary);">📝 紙本入境卡填寫地址</span>
            <div class="hotel-address-text">${esc(h.address || "")}</div>
            ${h.addressFloor ? `<div style="font-size:0.75rem;color:var(--ink-muted);">完整樓層：${esc(h.addressFloor)}</div>` : ""}
            <button class="btn btn-sm btn-primary" data-copy="${esc(h.address || "")}" type="button">📋 一鍵複製英文地址</button>
          </div>
        </div>
      </div>
    `).join("");

    const panel = document.getElementById("tab-flight-hotel");
    panel.innerHTML = `
      <div class="section-head">
        <h2>⚠️ 行前重要提醒</h2>
      </div>
      <div class="alerts-grid">${alertsHtml}</div>

      <div class="section-head">
        <h2>✈️ 去回程航班資訊</h2>
        <span class="section-note">2 位成人・0 位小孩 ｜ 大韓航空直飛桃園 ⇄ 仁川</span>
      </div>
      <div class="grid-2">
        ${renderFlightCard(m.flights.outbound, false)}
        ${renderFlightCard(m.flights.inbound, true)}
      </div>

      ${arrivalCardHtml}

      <div class="section-head">
        <h2>🏨 住宿資訊</h2>
        <button class="btn btn-sm" id="addHotelBtn" type="button">＋ 新增其他住宿</button>
      </div>
      <p class="section-note" style="margin:-6px 0 12px;">
        說明：原需求模板提到「兩個飯店」，經核對 Google Doc 行程後確認本次 3 晚皆續住 <strong>Unit M Hostel Myeongdong</strong>，未額外編造第二間飯店；若有臨時更換或加訂住宿，可隨時點「＋ 新增其他住宿」紀錄並與旅伴共編。
      </p>
      ${hotelsHtml}

      <div class="section-head">
        <h2>🚄 去程 AREX 直達車 QR 車票【已訂位】</h2>
        <span class="badge ${UI.unlockedArex ? "badge-ok" : "badge-warn"}">
          ${UI.unlockedArex ? `預訂編號 ${esc(UI.unlockedArex.bookingNo)}` : "🔒 已加密保護"}
        </span>
      </div>
      <div class="card">
        <p style="margin:0 0 6px;font-weight:800;">
          ${esc(ax.date)} 直達車 ${esc(ax.trainNo)} ｜ ${esc(ax.departTime)} 仁川 T2 → ${esc(ax.arriveTime)} 首爾站（${esc(ax.duration)}）
        </p>
        <p style="margin:0 0 6px;font-size:0.88rem;color:var(--ink-soft);">
          ${esc(ax.car)} <strong>${esc(ax.seats.join("、"))}</strong> · ${esc(ax.passengers)} ｜ ${esc(ax.officialFareNote)}
        </p>
        <p style="margin:0;font-size:0.84rem;">💡 ${esc(ax.tip)}</p>
        ${UI.unlockedArex ? `
          <div class="ticket-unlocked-bar">
            <span>🔓 已解鎖檢視｜預訂編號：<strong>${esc(UI.unlockedArex.bookingNo)}</strong></span>
            <button class="btn btn-sm" id="lockArexBtn" type="button">🔒 重新上鎖</button>
          </div>
          <div class="arex-grid">
            ${UI.unlockedArex.tickets.map((t) => `
              <figure class="arex-ticket" data-zoom="${esc(t.dataUrl)}" data-cap="AREX 直達車 ${esc(ax.trainNo)}｜${esc(t.car)} 座位 ${esc(t.seat)}">
                <img src="${esc(t.dataUrl)}" alt="${esc(t.alt)}">
                <figcaption>${esc(t.car)} ・ 座位 ${esc(t.seat)}</figcaption>
                <span class="zoom-hint">點擊放大全螢幕，方便閘門掃描 🔍</span>
              </figure>
            `).join("")}
          </div>
        ` : `
          <div class="ticket-lock-box">
            <div class="ticket-lock-icon">🔒</div>
            <div style="font-weight:800;font-size:0.95rem;">車票 QR 與預訂編號已加密保護</div>
            <div style="font-size:0.82rem;color:var(--ink-soft);">為保護公開網頁上的車票隱私，請輸入旅伴密碼以解鎖檢視 3C／3D 車票。</div>
            <form class="ticket-lock-form" id="unlockArexForm" autocomplete="off">
              <input class="ticket-lock-input" id="arexPwInput" type="password" inputmode="numeric" placeholder="輸入密碼" aria-label="車票解鎖密碼" required>
              <button class="btn btn-primary" type="submit" id="unlockArexBtn">🔓 解鎖車票</button>
            </form>
            <div class="ticket-lock-err" id="arexErr">${esc(UI.arexError || "")}</div>
          </div>
        `}
        ${renderLinks(ax.links)}
      </div>

      <div class="section-head">
        <h2>🚌 回程機場交通 ＆ 必備 App 速查</h2>
      </div>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin:0 0 10px;font-size:1.05rem;">回程仁川 T2 建議選項（01/03 10:00 出發）</h3>
          ${m.airportGuide.returnOptions.map((o) => `
            <div style="padding:10px 12px;background:var(--bg-tint);border-radius:14px;border:1.5px dashed var(--border-soft);margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;gap:8px;font-weight:800;font-size:0.9rem;">
                <span>${esc(o.mode)}</span>
                <span style="color:var(--primary);">${esc(o.price)}</span>
              </div>
              <div style="font-size:0.82rem;color:var(--ink-soft);margin-top:4px;">${esc(o.detail)}</div>
            </div>
          `).join("")}
          <a class="chip-link type-ticket" href="https://www.airportrailroad.com/ticket/rsv" target="_blank" rel="noopener">🎟️ 前往 AREX 官網訂票 ↗</a>
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;font-size:1.05rem;">📱 首爾自由行必備 App</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${m.airportGuide.apps.map((ap) => `
              <div style="display:flex;gap:10px;align-items:flex-start;padding:8px 10px;background:var(--bg-tint);border-radius:12px;">
                <span class="badge badge-ok" style="flex-shrink:0;">${esc(ap.name)}</span>
                <span style="font-size:0.83rem;color:var(--ink-soft);">${esc(ap.desc)}</span>
              </div>
            `).join("")}
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:12px 0 0;">${esc(m.footnote)}</p>
        </div>
      </div>
    `;

    panel.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const txt = btn.dataset.copy;
        const label = btn.dataset.copyLabel || "英文地址";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => showToast(`已複製${label}！`));
        } else {
          showToast("請長按文字手動複製");
        }
      });
    });

    panel.querySelectorAll("[data-zoom]").forEach((fig) => {
      fig.addEventListener("click", () => openLightbox(fig.dataset.zoom, fig.dataset.cap));
    });

    panel.querySelectorAll("[data-del-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delHotel;
        const item = Sync.state.customHotels.find((x) => x.id === id);
        if (item && confirm(`確定刪除住宿「${item.name}」？`)) {
          item._deleted = true;
          item.updatedAt = Date.now();
          Sync.commit();
          showToast("已刪除住宿紀錄");
        }
      });
    });

    document.getElementById("addHotelBtn").addEventListener("click", openAddHotelModal);

    const unlockForm = document.getElementById("unlockArexForm");
    if (unlockForm) {
      unlockForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const pwInp = document.getElementById("arexPwInput");
        const btn = document.getElementById("unlockArexBtn");
        const errEl = document.getElementById("arexErr");
        const pw = (pwInp.value || "").trim();
        if (!pw) return;
        btn.disabled = true;
        btn.textContent = "解密中…";
        errEl.textContent = "";
        try {
          const data = await decryptArexBundle(pw);
          UI.unlockedArex = data;
          UI.arexError = "";
          try { sessionStorage.setItem("seoul_2026_arex_unlocked", JSON.stringify(data)); } catch (_) {}
          showToast("🔓 車票已解鎖！");
          renderTabFlightHotel();
        } catch (err) {
          UI.arexError = err.message || "密碼不正確";
          errEl.textContent = UI.arexError;
          btn.disabled = false;
          btn.textContent = "🔓 解鎖車票";
          pwInp.select();
        }
      });
    }

    const lockBtn = document.getElementById("lockArexBtn");
    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        UI.unlockedArex = null;
        UI.arexError = "";
        try { sessionStorage.removeItem("seoul_2026_arex_unlocked"); } catch (_) {}
        showToast("🔒 已重新上鎖車票");
        renderTabFlightHotel();
      });
    }
  }

  function openAddHotelModal() {
    openModal("＋ 新增其他住宿", `
      <form id="hotelForm" class="form-grid">
        <div class="form-field span-4">
          <label>飯店／旅宿名稱 *</label>
          <input name="name" required placeholder="例如：L7 Myeongdong">
        </div>
        <div class="form-field span-4">
          <label>住宿日期／備註</label>
          <input name="stayDates" placeholder="例如：2027/01/01–01/03（2 晚）">
        </div>
        <div class="form-field span-2">
          <label>入住時間</label>
          <input name="checkIn" placeholder="15:00 後">
        </div>
        <div class="form-field span-2">
          <label>退房時間</label>
          <input name="checkOut" placeholder="11:00 前">
        </div>
        <div class="form-field span-4">
          <label>英文地址（入境卡用）</label>
          <input name="address" placeholder="英文地址">
        </div>
        <div class="form-field span-4">
          <label>備註</label>
          <textarea name="notes" rows="2" placeholder="訂房編號、注意事項等"></textarea>
        </div>
        <div class="form-field span-4" style="flex-direction:row;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn" id="cancelHotel">取消</button>
          <button type="submit" class="btn btn-primary">儲存住宿</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#cancelHotel").addEventListener("click", closeModal);
      body.querySelector("#hotelForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const rec = {
          id: uid("hotel"),
          name: fd.get("name").trim(),
          stayDates: fd.get("stayDates").trim(),
          checkIn: fd.get("checkIn").trim() || "待確認",
          checkOut: fd.get("checkOut").trim() || "待確認",
          address: fd.get("address").trim(),
          notes: fd.get("notes").trim() ? [fd.get("notes").trim()] : [],
          status: "已新增",
          links: [],
          isCustom: true,
          updatedAt: Date.now()
        };
        Sync.state.customHotels.push(rec);
        Sync.commit();
        closeModal();
        showToast("已新增住宿並儲存！");
      });
    });
  }

  /* ============================================================
   * Tab 2: 旅遊總支出及個人花費
   * ============================================================ */
  function computeFinancials() {
    const expenses = getActive("expenses");
    const travelers = Sync.state.travelers || DATA.TRIP_META.defaultTravelers;
    let totalTWD = 0, paidTWD = 0, unpaidTWD = 0;
    const byCurrency = {};
    const byCategory = {};
    const paidBy = {};
    const shareOf = {};
    travelers.forEach((t) => { paidBy[t] = 0; shareOf[t] = 0; });

    let unfilledCount = 0;

    expenses.forEach((ex) => {
      const amt = Number(ex.amount || 0);
      if (amt === 0) unfilledCount++;
      const twd = toTWD(amt, ex.currency);
      totalTWD += twd;
      if (ex.status === "paid") paidTWD += twd;
      else unpaidTWD += twd;

      byCurrency[ex.currency] = (byCurrency[ex.currency] || 0) + amt;
      byCategory[ex.category] = (byCategory[ex.category] || 0) + twd;

      if (amt > 0) {
        if (paidBy[ex.payer] == null) paidBy[ex.payer] = 0;
        paidBy[ex.payer] += twd;
        if (!ex.splitType || ex.splitType === "all") {
          const each = twd / Math.max(1, travelers.length);
          travelers.forEach((t) => { shareOf[t] += each; });
        } else {
          if (shareOf[ex.splitType] == null) shareOf[ex.splitType] = 0;
          shareOf[ex.splitType] += twd;
        }
      }
    });

    // Compute minimal settlement transfers
    const balances = travelers.map((t) => ({
      name: t,
      paid: paidBy[t] || 0,
      share: shareOf[t] || 0,
      net: (paidBy[t] || 0) - (shareOf[t] || 0)
    }));

    const debtors = balances.filter((b) => b.net < -1).map((b) => ({ name: b.name, amt: -b.net })).sort((a, b) => b.amt - a.amt);
    const creditors = balances.filter((b) => b.net > 1).map((b) => ({ name: b.name, amt: b.net })).sort((a, b) => b.amt - a.amt);
    const transfers = [];
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(debtors[i].amt, creditors[j].amt);
      if (pay >= 1) {
        transfers.push({ from: debtors[i].name, to: creditors[j].name, amt: Math.round(pay) });
      }
      debtors[i].amt -= pay;
      creditors[j].amt -= pay;
      if (debtors[i].amt < 1) i++;
      if (creditors[j].amt < 1) j++;
    }

    return { expenses, travelers, totalTWD, paidTWD, unpaidTWD, byCurrency, byCategory, balances, transfers, unfilledCount };
  }

  function renderTabSummary() {
    const fin = computeFinancials();
    const rates = Sync.state.rates || DATA.TRIP_META.defaultRates;
    const perPerson = fin.totalTWD / Math.max(1, fin.travelers.length);
    const curSummary = Object.entries(fin.byCurrency)
      .filter(([, v]) => v > 0)
      .map(([c, v]) => formatMoney(v, c))
      .join(" ＋ ") || "尚未輸入金額";

    const catEntries = Object.entries(fin.byCategory).sort((a, b) => b[1] - a[1]);
    const maxCat = Math.max(1, ...catEntries.map(([, v]) => v));

    const barColors = ["", "alt", "gold"];
    const catHtml = catEntries.length && maxCat > 1
      ? catEntries.map(([cat, val], idx) => `
        <div class="bar-row">
          <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(cat)}</span>
          <div class="bar-track"><div class="bar-fill ${barColors[idx % 3]}" style="width:${Math.round((val / maxCat) * 100)}%"></div></div>
          <span class="bar-amount">NT$ ${Math.round(val).toLocaleString("zh-TW")}</span>
        </div>
      `).join("")
      : `<div class="empty-state">尚未填入金額，於下方表格或「共編記帳」分頁填入金額後將自動繪製比例圖 ✨</div>`;

    const travelersHtml = fin.balances.map((b) => {
      const netColor = b.net > 1 ? "var(--secondary)" : (b.net < -1 ? "var(--danger)" : "var(--ink-soft)");
      const netText = b.net > 1
        ? `應收回 NT$ ${Math.round(b.net).toLocaleString("zh-TW")}`
        : (b.net < -1 ? `應補繳 NT$ ${Math.round(-b.net).toLocaleString("zh-TW")}` : "已結清 ✓");
      return `
        <div class="traveler-card">
          <div style="display:flex;align-items:center;margin-bottom:8px;">
            <span class="traveler-avatar">${esc(b.name.slice(0, 1).toUpperCase())}</span>
            <strong style="font-size:1.05rem;">${esc(b.name)}</strong>
          </div>
          <div style="font-size:0.84rem;display:flex;justify-content:space-between;"><span>已墊付</span><strong>NT$ ${Math.round(b.paid).toLocaleString("zh-TW")}</strong></div>
          <div style="font-size:0.84rem;display:flex;justify-content:space-between;"><span>應分攤</span><strong>NT$ ${Math.round(b.share).toLocaleString("zh-TW")}</strong></div>
          <div style="font-size:0.88rem;margin-top:6px;padding-top:6px;border-top:1.5px dashed var(--border-soft);color:${netColor};font-weight:900;text-align:right;">${netText}</div>
        </div>
      `;
    }).join("");

    const settleHtml = fin.transfers.length
      ? fin.transfers.map((tr) => `💸 建議結算：<strong>${esc(tr.from)}</strong> 轉帳給 <strong>${esc(tr.to)}</strong> <strong>NT$ ${tr.amt.toLocaleString("zh-TW")}</strong>`).join("<br>")
      : "✅ 目前所有已填寫金額項目皆已平衡（尚未填金額的項目請直接於下方補填）。";

    const filtered = fin.expenses.filter((ex) => {
      if (UI.summaryFilter === "paid") return ex.status === "paid";
      if (UI.summaryFilter === "unpaid") return ex.status !== "paid";
      return true;
    }).sort((a, b) => (a.date || "").localeCompare(b.date || ""));

    const rowsHtml = filtered.map((ex) => `
      <tr>
        <td style="white-space:nowrap;">${esc((ex.date || "").slice(5))}</td>
        <td>
          <strong>${esc(ex.title)}</strong>
          ${ex.note ? `<div style="font-size:0.75rem;color:var(--ink-muted);">${esc(ex.note)}</div>` : ""}
        </td>
        <td><span class="badge badge-muted">${esc(ex.category)}</span></td>
        <td style="white-space:nowrap;">
          <button class="badge ${ex.status === "paid" ? "badge-ok" : "badge-warn"}" data-toggle-status="${esc(ex.id)}" type="button" style="cursor:pointer;">
            ${ex.status === "paid" ? "✓ 已支付" : "○ 未支付"}
          </button>
        </td>
        <td style="white-space:nowrap;">${esc(ex.payer)}</td>
        <td class="num-col">
          <div style="display:inline-flex;align-items:center;gap:4px;">
            <span style="font-size:0.75rem;color:var(--ink-muted);">${esc(ex.currency)}</span>
            <input class="inline-amt-input" type="number" min="0" step="1" value="${Number(ex.amount || 0)}" data-inline-amt="${esc(ex.id)}" aria-label="${esc(ex.title)}金額">
          </div>
          ${ex.currency !== "TWD" && Number(ex.amount) > 0 ? `<div style="font-size:0.72rem;color:var(--ink-muted);">≈ NT$ ${Math.round(toTWD(ex.amount, ex.currency)).toLocaleString("zh-TW")}</div>` : ""}
        </td>
      </tr>
    `).join("");

    const panel = document.getElementById("tab-summary");
    panel.innerHTML = `
      <div class="section-head">
        <h2>📊 旅遊總支出總覽</h2>
        <button class="btn btn-sm btn-primary" id="gotoExpensesBtn" type="button">＋ 新增一筆消費</button>
      </div>

      <div class="rate-bar">
        <span style="font-weight:800;">💱 匯率換算設定（可自訂）：</span>
        <label class="rate-field">1 KRW = <input type="number" step="0.0001" id="rateKRW" value="${rates.KRW}"> TWD</label>
        <label class="rate-field">1 USD = <input type="number" step="0.1" id="rateUSD" value="${rates.USD}"> TWD</label>
        <label class="rate-field">1 JPY = <input type="number" step="0.001" id="rateJPY" value="${rates.JPY}"> TWD</label>
        <span style="font-size:0.76rem;color:var(--ink-muted);">（約 1 TWD ≈ ${(1 / Math.max(0.0001, rates.KRW)).toFixed(1)} KRW）</span>
      </div>

      <div class="grid-4" style="margin-bottom:18px;">
        <div class="kpi-card accent">
          <div class="kpi-label">預估／目前總支出</div>
          <div class="kpi-value">NT$ ${Math.round(fin.totalTWD).toLocaleString("zh-TW")}</div>
          <div class="kpi-sub">${esc(curSummary)}</div>
        </div>
        <div class="kpi-card paid">
          <div class="kpi-label">已支付總額</div>
          <div class="kpi-value">NT$ ${Math.round(fin.paidTWD).toLocaleString("zh-TW")}</div>
          <div class="kpi-sub">含已預訂機票／住宿／車票</div>
        </div>
        <div class="kpi-card unpaid">
          <div class="kpi-label">未支付／現場待付</div>
          <div class="kpi-value">NT$ ${Math.round(fin.unpaidTWD).toLocaleString("zh-TW")}</div>
          <div class="kpi-sub">門票、餐飲、交通預留</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">每人平均花費</div>
          <div class="kpi-value">NT$ ${Math.round(perPerson).toLocaleString("zh-TW")}</div>
          <div class="kpi-sub">尚有 ${fin.unfilledCount} 項待填實付金額</div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:18px;">
        <div class="card">
          <h3 style="margin:0 0 12px;font-size:1.05rem;">🏷️ 各分類花費比例（TWD）</h3>
          ${catHtml}
        </div>
        <div class="card">
          <h3 style="margin:0 0 12px;font-size:1.05rem;">👥 個人花費與智慧結算</h3>
          <div class="grid-2">${travelersHtml}</div>
          <div class="settlement-box">${settleHtml}</div>
        </div>
      </div>

      <div class="section-head">
        <h2>🧾 所有消費明細（含未支付）</h2>
        <div class="filter-pills" style="margin:0;">
          <button class="filter-pill ${UI.summaryFilter === "all" ? "active" : ""}" data-sum-filter="all" type="button">全部 (${fin.expenses.length})</button>
          <button class="filter-pill ${UI.summaryFilter === "paid" ? "active" : ""}" data-sum-filter="paid" type="button">已支付</button>
          <button class="filter-pill ${UI.summaryFilter === "unpaid" ? "active" : ""}" data-sum-filter="unpaid" type="button">未支付／待付</button>
        </div>
      </div>
      <div class="card">
        <p class="section-note" style="margin:0 0 10px;">
          💡 直接在表格右側輸入實付金額（例如機票、Unit M Hostel 3 晚房費），就會即時重算總支出與個人分攤！官方定價參考項目（AREX、景福宮、6015 巴士）皆可自由覆寫修改。
        </p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>日期</th>
                <th>項目明細</th>
                <th>分類</th>
                <th>狀態（可點擊切換）</th>
                <th>付款人</th>
                <th class="num-col">金額（可直接輸入）</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>

      ${DATA.CREDIT_CARD_GUIDE ? `
        <div class="section-head" id="ccGuideSection">
          <h2>💳 韓國實戰刷卡懶人包</h2>
          <button class="btn btn-sm" id="openCardsFromSum" type="button">彈窗速查 ↗</button>
        </div>
        <div class="card">
          ${renderCreditCardGuideHtml(false)}
        </div>
      ` : ""}
    `;

    panel.querySelector("#gotoExpensesBtn").addEventListener("click", () => switchTab("expenses"));
    const openCardsFromSum = panel.querySelector("#openCardsFromSum");
    if (openCardsFromSum) openCardsFromSum.addEventListener("click", openCardsModal);
    ["KRW", "USD", "JPY"].forEach((cur) => {
      panel.querySelector(`#rate${cur}`).addEventListener("change", (e) => {
        const val = parseFloat(e.target.value);
        if (val > 0) {
          Sync.state.rates[cur] = val;
          Sync.state.ratesUpdatedAt = Date.now();
          Sync.commit();
          showToast(`已更新 ${cur} 匯率`);
        }
      });
    });
    panel.querySelectorAll("[data-sum-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.summaryFilter = btn.dataset.sumFilter;
        renderTabSummary();
      });
    });
    panel.querySelectorAll("[data-toggle-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = Sync.state.expenses.find((x) => x.id === btn.dataset.toggleStatus);
        if (ex) {
          ex.status = ex.status === "paid" ? "unpaid" : "paid";
          ex.updatedAt = Date.now();
          Sync.commit();
          showToast(`已更新「${ex.title}」為${ex.status === "paid" ? "已支付" : "未支付"}`);
        }
      });
    });
    panel.querySelectorAll("[data-inline-amt]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const ex = Sync.state.expenses.find((x) => x.id === inp.dataset.inlineAmt);
        if (ex) {
          ex.amount = Math.max(0, Number(inp.value || 0));
          ex.updatedAt = Date.now();
          Sync.commit();
          showToast("已更新金額並重算總支出");
        }
      });
    });
  }

  /* ============================================================
   * Tab 3: 每日行程（日期時間軸切換）
   * ============================================================ */
  function renderTabItinerary() {
    const panel = document.getElementById("tab-itinerary");
    const switcherHtml = `
      <div class="day-switcher" role="tablist" aria-label="行程日期時間軸">
        ${DATA.ITINERARY_DAYS.map((d) => `
          <button class="day-pill ${UI.activeDayId === d.id ? "active" : ""}" data-day="${esc(d.id)}" type="button">
            <span class="dp-day">${esc(d.dayLabel)}</span>
            <span class="dp-date">${esc(d.date)}（${esc(d.weekday)}）</span>
          </button>
        `).join("")}
        <button class="day-pill ${UI.activeDayId === "overview" ? "active" : ""}" data-day="overview" type="button">
          <span class="dp-day">四日總覽</span>
          <span class="dp-date">一目瞭然</span>
        </button>
      </div>
    `;

    let bodyHtml = "";
    if (UI.activeDayId === "overview") {
      bodyHtml = `
        <div class="grid-2">
          ${DATA.ITINERARY_DAYS.map((d) => {
            const custom = getActive("customStops").filter((s) => s.dayId === d.id);
            const allStops = [...d.stops, ...custom];
            return `
              <div class="overview-day-card" data-jump-day="${esc(d.id)}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span class="badge badge-ok">${esc(d.dayLabel)} · ${esc(d.date)}（${esc(d.weekday)}）</span>
                  <span style="font-size:0.78rem;color:var(--primary);font-weight:800;">查看詳細 →</span>
                </div>
                <h3 style="margin:4px 0 6px;font-size:1.08rem;">${esc(d.title)}</h3>
                <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink-soft);">${esc(d.summary)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${allStops.map((s) => `<span class="badge badge-muted">${esc(s.time)} ${esc(s.title.slice(0, 12))}</span>`).join("")}
                </div>
                <div style="margin-top:10px;font-size:0.78rem;color:var(--secondary);font-weight:800;">🏨 住宿：${esc(d.hotelName)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const day = DATA.ITINERARY_DAYS.find((d) => d.id === UI.activeDayId) || DATA.ITINERARY_DAYS[0];
      const custom = getActive("customStops").filter((s) => s.dayId === day.id);
      const allStops = [...day.stops, ...custom].sort((a, b) => (a.time || "").localeCompare(b.time || ""));

      const timelineHtml = allStops.map((s) => {
        const done = Boolean(Sync.state.stopStatus[s.id] && Sync.state.stopStatus[s.id].done);
        const memo = (Sync.state.stopNotes[s.id] && Sync.state.stopNotes[s.id].text) || "";
        const mIcon = MODE_ICONS[s.transportMode] || "📍";
        const modeCls = `mode-${esc(s.transportMode || "walk")}`;
        return `
          <div class="timeline-item ${done ? "done" : ""}">
            <div class="timeline-dot"></div>
            <article class="stop-card">
              <div class="stop-top">
                <div class="stop-time-group">
                  <span class="stop-time">${esc(s.time)}</span>
                  <span class="stop-duration">⏱ 預計停留 ${esc(s.duration || "彈性")}</span>
                  <span class="mode-badge ${modeCls}">${mIcon} ${esc(s.transportLabel || "交通")}</span>
                </div>
                <label style="display:inline-flex;align-items:center;gap:5px;font-size:0.78rem;font-weight:800;cursor:pointer;">
                  <input type="checkbox" ${done ? "checked" : ""} data-stop-done="${esc(s.id)}" style="width:17px;height:17px;accent-color:var(--secondary);">
                  已完成
                </label>
              </div>
              <h4 class="stop-title">
                <span>${esc(s.title)}</span>
                ${s.badge ? `<span class="badge ${s.badge.includes("已") ? "badge-ok" : "badge-warn"}">${esc(s.badge)}</span>` : ""}
              </h4>
              ${s.transportDetail ? `<div class="stop-transit">🧭 <strong>交通方式：</strong>${esc(s.transportDetail)}</div>` : ""}
              ${(s.notes && s.notes.length) ? `<ul class="stop-notes">${s.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
              ${renderLinks(s.links)}
              <div class="stop-memo">
                <span style="font-size:0.8rem;font-weight:800;white-space:nowrap;">✏️ 旅伴筆記</span>
                <input type="text" placeholder="寫下即時備註、候位號碼或集合提醒（自動儲存共編）" value="${esc(memo)}" data-stop-memo="${esc(s.id)}">
                ${s.isCustom ? `<button class="btn btn-sm btn-danger" data-del-stop="${esc(s.id)}" type="button">刪除</button>` : ""}
              </div>
            </article>
          </div>
        `;
      }).join("");

      const backupsHtml = day.backups && day.backups.length ? `
        <div class="section-head">
          <h2>💡 有空再去（順路備案）</h2>
        </div>
        <div class="grid-2">
          ${day.backups.map((b) => `
            <div class="card">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="badge badge-muted">${esc(b.tag)}</span>
                <span class="mode-badge mode-${esc(b.transportMode || "walk")}">${MODE_ICONS[b.transportMode] || "📍"} ${esc(b.transportLabel)}</span>
              </div>
              <h4 style="margin:2px 0 5px;font-size:1.02rem;">${esc(b.title)}</h4>
              <p style="margin:0;font-size:0.84rem;color:var(--ink-soft);">${esc(b.detail)}</p>
              ${renderLinks(b.links)}
            </div>
          `).join("")}
        </div>
      ` : "";

      const shoppingMapHtml = day.id === "day3" && DATA.SHOPPING_ROUTES ? renderShoppingRouteSection() : "";

      bodyHtml = `
        <div class="day-hero card-tape">
          <div class="day-hero-body">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-warn">${esc(day.dayLabel)} · ${esc(day.fullDate)}（${esc(day.weekday)}）</span>
            </div>
            <h3>${esc(day.title)}</h3>
            <p class="day-hero-summary">${esc(day.summary)}</p>
            <div class="day-tip-box">🧣 <strong>穿搭／提醒：</strong>${esc(day.weatherTip)}</div>
            <div class="day-hotel-pill">🏨 住宿：${esc(day.hotelName)}</div>
          </div>
          <div class="day-hero-art">
            <img src="${esc(day.coverImage)}" alt="${esc(day.title)} 手繪插畫">
          </div>
        </div>

        <div class="section-head">
          <h2>🕒 必去主線時間軸</h2>
          <button class="btn btn-sm btn-primary" id="addStopBtn" type="button">＋ 新增當日行程</button>
        </div>
        <div class="timeline">${timelineHtml}</div>
        ${shoppingMapHtml}
        ${backupsHtml}
      `;
    }

    panel.innerHTML = switcherHtml + bodyHtml;
    if (UI.activeDayId === "day3" && DATA.SHOPPING_ROUTES) {
      bindShoppingRouteEvents(panel);
    }

    panel.querySelectorAll("[data-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.activeDayId = btn.dataset.day;
        renderTabItinerary();
      });
    });
    panel.querySelectorAll("[data-jump-day]").forEach((card) => {
      card.addEventListener("click", () => {
        UI.activeDayId = card.dataset.jumpDay;
        renderTabItinerary();
      });
    });
    panel.querySelectorAll("[data-stop-done]").forEach((cb) => {
      cb.addEventListener("change", () => {
        Sync.state.stopStatus[cb.dataset.stopDone] = { done: cb.checked, updatedAt: Date.now() };
        Sync.commit();
      });
    });
    panel.querySelectorAll("[data-stop-memo]").forEach((inp) => {
      inp.addEventListener("change", () => {
        Sync.state.stopNotes[inp.dataset.stopMemo] = { text: inp.value.trim(), updatedAt: Date.now() };
        Sync.commit();
        showToast("已儲存旅伴筆記");
      });
    });
    panel.querySelectorAll("[data-del-stop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = Sync.state.customStops.find((x) => x.id === btn.dataset.delStop);
        if (s && confirm(`刪除行程「${s.title}」？`)) {
          s._deleted = true;
          s.updatedAt = Date.now();
          Sync.commit();
          showToast("已刪除自訂行程");
        }
      });
    });
    const addBtn = panel.querySelector("#addStopBtn");
    if (addBtn) addBtn.addEventListener("click", () => openAddStopModal(UI.activeDayId));
  }

  function renderShoppingRouteSection() {
    const routes = DATA.SHOPPING_ROUTES;
    const area = routes[UI.shoppingArea] || routes.seongsu;
    const selected = area.stops.find((s) => s.id === UI.shoppingStopId) || area.stops[0];

    const roadsSvg = area.roads.map((r) => `
      <path d="${esc(r.d)}" fill="none" stroke="var(--border-soft)" stroke-width="14" stroke-linecap="round" opacity="0.55"></path>
      ${r.label ? `<text x="${r.lx}" y="${r.ly}" text-anchor="middle" fill="var(--ink-muted)" font-size="12" font-weight="700">${esc(r.label)}</text>` : ""}
    `).join("");

    const landmarksSvg = area.landmarks.map((lm) => `
      <text x="${lm.x}" y="${lm.y}" text-anchor="${lm.anchor}" fill="var(--ink-soft)" font-size="12" font-weight="700">${esc(lm.text)}</text>
    `).join("");

    const pts = area.stops.map((s) => `${s.x},${s.y}`).join(" ");
    const pinsSvg = area.stops.map((s) => {
      const isSel = s.id === selected.id;
      return `
        <g class="route-pin ${isSel ? "selected" : ""}" data-route-stop="${esc(s.id)}" role="button" tabindex="0" aria-label="${esc(s.title)}">
          ${isSel ? `<circle cx="${s.x}" cy="${s.y}" r="21" fill="var(--accent)" opacity="0.32"></circle>` : ""}
          <circle cx="${s.x}" cy="${s.y}" r="${s.scheduled ? 15 : 13}" fill="${s.scheduled ? "var(--accent)" : "var(--primary)"}" stroke="var(--bg-card)" stroke-width="2.5"></circle>
          <text x="${s.x}" y="${s.y + 4.5}" text-anchor="middle" fill="#FFFDF8" font-size="12" font-weight="900">${esc(s.badge)}</text>
          <text x="${s.labelPos[0]}" y="${s.labelPos[1]}" text-anchor="${s.anchor}" fill="${isSel ? "var(--ink)" : "var(--ink-soft)"}" font-size="12" font-weight="${isSel ? 900 : 700}">${esc(s.short)}</text>
        </g>
      `;
    }).join("");

    const chipsHtml = area.stops.map((s) => `
      <button class="route-store-chip ${s.id === selected.id ? "active" : ""} ${s.scheduled ? "scheduled" : ""}" data-route-stop="${esc(s.id)}" type="button">
        <span>${esc(s.badge)}</span><span>${esc(s.short)}</span>
      </button>
    `).join("");

    return `
      <div class="section-head">
        <h2>🗺️ 聖水洞 ＆ 漢南洞 不走回頭路逛街路線圖</h2>
        <span class="section-note">點擊地圖節點或店名查看地址與導航</span>
      </div>
      <div class="card route-map-card">
        <div class="route-map-top">
          <div class="subtabs" style="margin:0;">
            <button class="subtab-btn ${UI.shoppingArea === "seongsu" ? "active" : ""}" data-route-area="seongsu" type="button">${esc(routes.seongsu.tabLabel)}</button>
            <button class="subtab-btn ${UI.shoppingArea === "hannam" ? "active" : ""}" data-route-area="hannam" type="button">${esc(routes.hannam.tabLabel)}</button>
          </div>
          <div class="route-legend">
            <span><span class="route-legend-dot scheduled"></span>行程必去</span>
            <span><span class="route-legend-dot extra"></span>順路推薦</span>
          </div>
        </div>

        <p class="route-map-sub"><strong>動線規劃：</strong>${esc(area.subtitle)}<br>💡 ${esc(area.tip)}</p>

        <div class="route-map-svg-wrap">
          <svg viewBox="0 0 680 236" role="img" aria-label="${esc(area.tabLabel)} 互動路線圖">
            ${roadsSvg}
            ${landmarksSvg}
            <polyline points="${pts}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" class="route-dash-flow" opacity="0.88"></polyline>
            ${pinsSvg}
          </svg>
        </div>

        <div class="route-store-list">${chipsHtml}</div>

        <div class="route-detail-strip">
          <div class="route-detail-info">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="badge ${selected.scheduled ? "badge-warn" : "badge-ok"}">${esc(selected.badge)} · ${esc(selected.tag)}</span>
              <strong style="font-size:1rem;">${esc(selected.title)}</strong>
              <span style="font-size:0.78rem;color:var(--ink-muted);">｜${esc(selected.next)}</span>
            </div>
            <div style="color:var(--ink-soft);">${esc(selected.desc)}</div>
            <div class="route-addr-row">
              <span class="route-addr-code">${esc(selected.addr)}</span>
              <button class="btn btn-sm" data-route-copy="${esc(selected.addr)}" type="button">📋 複製地址</button>
            </div>
          </div>
          <div class="chip-row" style="margin:0;">
            ${selected.yt ? `<a class="chip-link type-yt" href="${esc(selected.yt)}" target="_blank" rel="noopener">▶️ YouTube ↗</a>` : ""}
            <a class="chip-link type-nmap" href="${esc(selected.nmap)}" target="_blank" rel="noopener">🟢 Naver Map ↗</a>
            <a class="chip-link type-gmap" href="${esc(selected.gmap)}" target="_blank" rel="noopener">📍 Google Map ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  function bindShoppingRouteEvents(panel) {
    panel.querySelectorAll("[data-route-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextArea = btn.dataset.routeArea;
        if (nextArea === UI.shoppingArea) return;
        UI.shoppingArea = nextArea;
        UI.shoppingStopId = nextArea === "seongsu" ? "s6" : "h4";
        renderTabItinerary();
      });
    });
    panel.querySelectorAll("[data-route-stop]").forEach((el) => {
      const pick = () => {
        UI.shoppingStopId = el.dataset.routeStop;
        renderTabItinerary();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });
    panel.querySelectorAll("[data-route-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const txt = btn.dataset.routeCopy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => showToast("已複製韓文地址！"));
        } else {
          showToast("請長按地址手動複製");
        }
      });
    });
  }

  function openAddStopModal(dayId) {
    openModal("＋ 新增當日行程", `
      <form id="stopForm" class="form-grid">
        <div class="form-field span-2">
          <label>時間 *</label>
          <input type="time" name="time" value="14:00" required>
        </div>
        <div class="form-field span-2">
          <label>預計停留時間</label>
          <input name="duration" placeholder="例如：約 1 小時">
        </div>
        <div class="form-field span-4">
          <label>景點／餐廳名稱 *</label>
          <input name="title" required placeholder="例如：Onion 聖水店">
        </div>
        <div class="form-field span-2">
          <label>交通方式</label>
          <select name="transportMode">
            <option value="walk">🚶 步行</option>
            <option value="subway">🚇 地鐵</option>
            <option value="bus">🚌 巴士</option>
            <option value="taxi">🚕 計程車</option>
            <option value="arex">🚄 AREX 快線</option>
            <option value="flight">✈️ 航班</option>
          </select>
        </div>
        <div class="form-field span-2">
          <label>交通標籤</label>
          <input name="transportLabel" placeholder="例如：步行 8 分鐘">
        </div>
        <div class="form-field span-4">
          <label>交通詳細說明</label>
          <input name="transportDetail" placeholder="幾號出口、轉乘資訊等">
        </div>
        <div class="form-field span-4">
          <label>備註</label>
          <textarea name="notes" rows="2" placeholder="必吃必拍重點"></textarea>
        </div>
        <div class="form-field span-4" style="flex-direction:row;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn" id="cancelStop">取消</button>
          <button type="submit" class="btn btn-primary">加入行程</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#cancelStop").addEventListener("click", closeModal);
      body.querySelector("#stopForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const mode = fd.get("transportMode");
        const modeNames = { walk: "步行", subway: "地鐵", bus: "巴士", taxi: "計程車", arex: "AREX", flight: "航班" };
        Sync.state.customStops.push({
          id: uid("stop"),
          dayId,
          time: fd.get("time"),
          duration: fd.get("duration").trim() || "彈性",
          transportMode: mode,
          transportLabel: fd.get("transportLabel").trim() || modeNames[mode],
          transportDetail: fd.get("transportDetail").trim(),
          title: fd.get("title").trim(),
          badge: "旅伴新增",
          notes: fd.get("notes").trim() ? [fd.get("notes").trim()] : [],
          links: [],
          isCustom: true,
          updatedAt: Date.now()
        });
        Sync.commit();
        closeModal();
        showToast("已加入行程並同步！");
      });
    });
  }

  /* ============================================================
   * Tab 4: 記帳（完整新增／編輯／自動加總／共編／匯出 CSV）
   * ============================================================ */
  function renderTabExpenses() {
    const fin = computeFinancials();
    const cats = allCategories();
    const editing = UI.editingExpenseId ? fin.expenses.find((x) => x.id === UI.editingExpenseId) : null;
    const isCustomCat = editing && !cats.includes(editing.category);

    const list = fin.expenses.filter((ex) => {
      const f = UI.expenseFilters;
      if (f.status !== "all" && ex.status !== f.status) return false;
      if (f.category !== "all" && ex.category !== f.category) return false;
      if (f.payer !== "all" && ex.payer !== f.payer) return false;
      if (f.search && !(`${ex.title} ${ex.note || ""} ${ex.category}`).toLowerCase().includes(f.search.toLowerCase())) return false;
      return true;
    }).sort((a, b) => (a.date || "").localeCompare(b.date || "") || (b.updatedAt || 0) - (a.updatedAt || 0));

    const filteredTWD = list.reduce((sum, ex) => sum + toTWD(ex.amount, ex.currency), 0);
    const filteredByCur = {};
    list.forEach((ex) => { filteredByCur[ex.currency] = (filteredByCur[ex.currency] || 0) + Number(ex.amount || 0); });
    const filteredCurText = Object.entries(filteredByCur).filter(([, v]) => v > 0).map(([c, v]) => formatMoney(v, c)).join(" ＋ ") || "NT$ 0";

    const panel = document.getElementById("tab-expenses");
    panel.innerHTML = `
      <div class="section-head">
        <h2>${editing ? "✏️ 編輯花費紀錄" : "💰 新增一筆花費"}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" id="expCardsBtn" type="button">💳 刷卡順序</button>
          <button class="btn btn-sm" id="exportCsvBtn" type="button">📥 匯出 CSV</button>
        </div>
      </div>
      <div class="card">
        <form id="expenseForm" class="form-grid">
          <div class="form-field">
            <label>日期 *</label>
            <input type="date" name="date" required value="${esc(editing ? editing.date : "2026-12-31")}">
          </div>
          <div class="form-field span-2">
            <label>消費項目 *</label>
            <input type="text" name="title" required placeholder="例如：Olive Young 伴手禮、咖啡" value="${esc(editing ? editing.title : "")}">
          </div>
          <div class="form-field">
            <label>分類 *</label>
            <select name="category" id="expCatSelect">
              ${cats.map((c) => `<option value="${esc(c)}" ${editing && editing.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
              <option value="__custom__" ${isCustomCat ? "selected" : ""}>＋ 自行輸入分類…</option>
            </select>
          </div>
          <div class="form-field span-2" id="customCatWrap" style="display:${isCustomCat ? "flex" : "none"};">
            <label>自訂分類名稱 *</label>
            <input type="text" name="customCategory" placeholder="例如：美妝、藥妝、計程車" value="${isCustomCat ? esc(editing.category) : ""}">
          </div>
          <div class="form-field">
            <label>金額 *</label>
            <input type="number" name="amount" min="0" step="any" required placeholder="0" value="${editing ? Number(editing.amount || 0) : ""}">
          </div>
          <div class="form-field">
            <label>幣別</label>
            <select name="currency">
              ${["KRW", "TWD", "USD", "JPY"].map((c) => `<option value="${c}" ${(editing ? editing.currency : "KRW") === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label>誰付款</label>
            <select name="payer">
              ${fin.travelers.map((t) => `<option value="${esc(t)}" ${editing && editing.payer === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label>分攤方式</label>
            <select name="splitType">
              <option value="all" ${!editing || editing.splitType === "all" ? "selected" : ""}>全員均分（${fin.travelers.length} 人）</option>
              ${fin.travelers.map((t) => `<option value="${esc(t)}" ${editing && editing.splitType === t ? "selected" : ""}>僅 ${esc(t)} 個人花費</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label>付款狀態</label>
            <select name="status">
              <option value="paid" ${!editing || editing.status === "paid" ? "selected" : ""}>✓ 已支付</option>
              <option value="unpaid" ${editing && editing.status === "unpaid" ? "selected" : ""}>○ 未支付／待付</option>
            </select>
          </div>
          <div class="form-field span-2">
            <label>備註</label>
            <input type="text" name="note" placeholder="刷哪張卡（幣倍／台新Pay+／SPORT／大戶／Unicard）、現金、退稅提醒等" value="${esc(editing ? editing.note || "" : "")}">
          </div>
          <div class="form-field span-4" style="flex-direction:row;justify-content:flex-end;gap:8px;">
            ${editing ? `<button type="button" class="btn" id="cancelEditExp">取消編輯</button>` : ""}
            <button type="submit" class="btn btn-primary">${editing ? "💾 儲存修改" : "＋ 加入記帳"}</button>
          </div>
        </form>
      </div>

      <div class="section-head">
        <h2>📒 記帳明細清單</h2>
        <span class="badge badge-ok">目前篩選合計：NT$ ${Math.round(filteredTWD).toLocaleString("zh-TW")}（${esc(filteredCurText)}）</span>
      </div>
      <div class="card">
        <div class="form-grid" style="margin-bottom:14px;">
          <div class="form-field">
            <label>搜尋項目</label>
            <input type="search" id="expSearch" placeholder="輸入關鍵字…" value="${esc(UI.expenseFilters.search)}">
          </div>
          <div class="form-field">
            <label>分類篩選</label>
            <select id="expFilterCat">
              <option value="all">全部分類</option>
              ${cats.map((c) => `<option value="${esc(c)}" ${UI.expenseFilters.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label>狀態篩選</label>
            <select id="expFilterStatus">
              <option value="all" ${UI.expenseFilters.status === "all" ? "selected" : ""}>全部狀態</option>
              <option value="paid" ${UI.expenseFilters.status === "paid" ? "selected" : ""}>已支付</option>
              <option value="unpaid" ${UI.expenseFilters.status === "unpaid" ? "selected" : ""}>未支付</option>
            </select>
          </div>
          <div class="form-field">
            <label>付款人篩選</label>
            <select id="expFilterPayer">
              <option value="all">全部旅伴</option>
              ${fin.travelers.map((t) => `<option value="${esc(t)}" ${UI.expenseFilters.payer === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
            </select>
          </div>
        </div>

        ${list.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>日期</th>
                  <th>項目／備註</th>
                  <th>分類</th>
                  <th>付款／分攤</th>
                  <th>狀態</th>
                  <th class="num-col">金額</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((ex) => `
                  <tr>
                    <td style="white-space:nowrap;">${esc((ex.date || "").slice(5))}</td>
                    <td>
                      <strong>${esc(ex.title)}</strong>
                      ${ex.note ? `<div style="font-size:0.75rem;color:var(--ink-muted);">${esc(ex.note)}</div>` : ""}
                    </td>
                    <td><span class="badge badge-muted">${esc(ex.category)}</span></td>
                    <td style="font-size:0.8rem;">
                      <div><strong>${esc(ex.payer)}</strong> 付款</div>
                      <div style="color:var(--ink-muted);">${!ex.splitType || ex.splitType === "all" ? "全員均分" : `僅 ${esc(ex.splitType)}`}</div>
                    </td>
                    <td><span class="badge ${ex.status === "paid" ? "badge-ok" : "badge-warn"}">${ex.status === "paid" ? "已支付" : "未支付"}</span></td>
                    <td class="num-col">
                      <strong>${esc(formatMoney(ex.amount, ex.currency))}</strong>
                      ${ex.currency !== "TWD" && Number(ex.amount) > 0 ? `<div style="font-size:0.73rem;color:var(--ink-muted);">≈ NT$ ${Math.round(toTWD(ex.amount, ex.currency)).toLocaleString("zh-TW")}</div>` : ""}
                    </td>
                    <td style="white-space:nowrap;text-align:right;">
                      <button class="btn btn-sm" data-edit-exp="${esc(ex.id)}" type="button">編輯</button>
                      <button class="btn btn-sm btn-danger" data-del-exp="${esc(ex.id)}" type="button">刪除</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">找不到符合條件的花費紀錄</div>`}
      </div>
    `;

    const catSel = panel.querySelector("#expCatSelect");
    const customWrap = panel.querySelector("#customCatWrap");
    catSel.addEventListener("change", () => {
      customWrap.style.display = catSel.value === "__custom__" ? "flex" : "none";
    });

    panel.querySelector("#expenseForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let category = fd.get("category");
      if (category === "__custom__") {
        category = (fd.get("customCategory") || "").trim();
        if (!category) { showToast("請輸入自訂分類名稱"); return; }
        if (!Sync.state.customCategories.includes(category)) {
          Sync.state.customCategories.push(category);
          Sync.state.customCategoriesUpdatedAt = Date.now();
        }
      }
      const rec = {
        id: editing ? editing.id : uid("exp"),
        date: fd.get("date"),
        title: fd.get("title").trim(),
        category,
        amount: Math.max(0, Number(fd.get("amount") || 0)),
        currency: fd.get("currency"),
        payer: fd.get("payer"),
        splitType: fd.get("splitType"),
        status: fd.get("status"),
        note: (fd.get("note") || "").trim(),
        updatedAt: Date.now()
      };
      if (editing) {
        const idx = Sync.state.expenses.findIndex((x) => x.id === editing.id);
        if (idx >= 0) Sync.state.expenses[idx] = rec;
        UI.editingExpenseId = null;
        showToast("已更新消費紀錄！");
      } else {
        Sync.state.expenses.push(rec);
        showToast("已新增消費並自動加總！");
      }
      Sync.commit();
    });

    const cancelEdit = panel.querySelector("#cancelEditExp");
    if (cancelEdit) cancelEdit.addEventListener("click", () => { UI.editingExpenseId = null; renderTabExpenses(); });

    panel.querySelector("#expSearch").addEventListener("input", (e) => {
      UI.expenseFilters.search = e.target.value;
      const pos = e.target.selectionStart;
      renderTabExpenses();
      const next = document.getElementById("expSearch");
      if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
    });
    panel.querySelector("#expFilterCat").addEventListener("change", (e) => { UI.expenseFilters.category = e.target.value; renderTabExpenses(); });
    panel.querySelector("#expFilterStatus").addEventListener("change", (e) => { UI.expenseFilters.status = e.target.value; renderTabExpenses(); });
    panel.querySelector("#expFilterPayer").addEventListener("change", (e) => { UI.expenseFilters.payer = e.target.value; renderTabExpenses(); });

    panel.querySelectorAll("[data-edit-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.editingExpenseId = btn.dataset.editExp;
        renderTabExpenses();
        window.scrollTo({ top: 200, behavior: "smooth" });
      });
    });
    panel.querySelectorAll("[data-del-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = Sync.state.expenses.find((x) => x.id === btn.dataset.delExp);
        if (ex && confirm(`確定刪除「${ex.title}」？`)) {
          ex._deleted = true;
          ex.updatedAt = Date.now();
          if (UI.editingExpenseId === ex.id) UI.editingExpenseId = null;
          Sync.commit();
          showToast("已刪除花費紀錄");
        }
      });
    });

    const expCardsBtn = panel.querySelector("#expCardsBtn");
    if (expCardsBtn) expCardsBtn.addEventListener("click", openCardsModal);

    panel.querySelector("#exportCsvBtn").addEventListener("click", () => {
      const header = ["日期", "項目", "分類", "金額", "幣別", "折合TWD", "付款人", "分攤", "狀態", "備註"];
      const rows = fin.expenses.map((ex) => [
        ex.date, ex.title, ex.category, ex.amount, ex.currency,
        Math.round(toTWD(ex.amount, ex.currency)), ex.payer,
        !ex.splitType || ex.splitType === "all" ? "全員均分" : ex.splitType,
        ex.status === "paid" ? "已支付" : "未支付", ex.note || ""
      ].map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","));
      const csv = "\uFEFF" + [header.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "首爾跨年旅遊記帳明細.csv";
      a.click();
      showToast("已匯出 CSV 記帳檔！");
    });
  }

  /* ============================================================
   * Tab 5: 行李準備 & 行前待辦
   * ============================================================ */
  function renderTabPacking() {
    const isPacking = UI.packingSubTab === "packing";
    const colName = isPacking ? "packing" : "todos";
    const items = getActive(colName);
    const categories = ["全部", ...Array.from(new Set(items.map((x) => x.category || "其他")))];
    if (!categories.includes(UI.packingCategory)) UI.packingCategory = "全部";

    const doneCount = items.filter((x) => x.checked).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;
    const visible = UI.packingCategory === "全部" ? items : items.filter((x) => (x.category || "其他") === UI.packingCategory);
    const travelers = ["共同", ...(Sync.state.travelers || DATA.TRIP_META.defaultTravelers)];

    const listHtml = visible.map((it) => {
      const isEditing = (isPacking ? UI.editingPackingId : UI.editingTodoId) === it.id;
      if (isEditing) {
        return `
          <form class="check-item" data-save-item="${esc(it.id)}" style="flex-wrap:wrap;">
            <input type="text" name="text" value="${esc(it.text)}" required style="flex:1;min-width:180px;padding:7px 10px;border:2px solid var(--primary);border-radius:10px;">
            <input type="text" name="note" value="${esc(it.note || "")}" placeholder="備註" style="width:160px;padding:7px 10px;border:1.5px solid var(--border-soft);border-radius:10px;">
            ${isPacking ? `<select name="assignee" style="padding:7px;border-radius:10px;border:1.5px solid var(--border-soft);">${travelers.map((t) => `<option value="${esc(t)}" ${it.assignee === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
            <button class="btn btn-sm btn-primary" type="submit">儲存</button>
            <button class="btn btn-sm" type="button" data-cancel-item>取消</button>
          </form>
        `;
      }
      return `
        <div class="check-item ${it.checked ? "checked" : ""}">
          <input type="checkbox" ${it.checked ? "checked" : ""} data-toggle-item="${esc(it.id)}" aria-label="${esc(it.text)}">
          <div class="ci-body">
            <div class="ci-text">${esc(it.text)}</div>
            <div class="ci-note">
              <span class="badge badge-muted" style="font-size:0.68rem;">${esc(it.category || "其他")}</span>
              ${isPacking && it.assignee ? `<span class="badge badge-ok" style="font-size:0.68rem;">${esc(it.assignee)}</span>` : ""}
              ${it.note ? ` ${esc(it.note)}` : ""}
            </div>
            ${it.links && it.links.length ? renderLinks(it.links) : ""}
          </div>
          <div class="ci-actions">
            <button class="btn btn-sm" data-edit-item="${esc(it.id)}" type="button">編輯</button>
            <button class="btn btn-sm btn-danger" data-del-item="${esc(it.id)}" type="button">刪除</button>
          </div>
        </div>
      `;
    }).join("");

    const panel = document.getElementById("tab-packing");
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:8px;">
        <div class="subtabs">
          <button class="subtab-btn ${isPacking ? "active" : ""}" data-subtab="packing" type="button">🧳 行李打包清單</button>
          <button class="subtab-btn ${!isPacking ? "active" : ""}" data-subtab="todos" type="button">📋 行前待辦清單</button>
        </div>
        <span class="section-note">所有勾選、新增、編輯皆會自動儲存並同步旅伴</span>
      </div>

      <div class="progress-box">
        <div class="progress-top">
          <span>${isPacking ? "行李打包進度" : "行前待辦進度"}</span>
          <span>已完成 ${doneCount} / ${items.length} 項（${pct}%）</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <form id="addItemForm" class="form-grid">
          <div class="form-field span-2">
            <label>新增${isPacking ? "行李項目" : "待辦事項"} *</label>
            <input name="text" required placeholder="${isPacking ? "例如：拍立得底片、眼藥水" : "例如：預約機場接送"}">
          </div>
          <div class="form-field">
            <label>分類</label>
            <input name="category" list="catDatalist" placeholder="選擇或輸入分類" value="${isPacking ? "退稅與隨身小物" : "訂票與入境準備"}">
            <datalist id="catDatalist">
              ${categories.filter((c) => c !== "全部").map((c) => `<option value="${esc(c)}">`).join("")}
            </datalist>
          </div>
          ${isPacking ? `
            <div class="form-field">
              <label>誰負責帶</label>
              <select name="assignee">${travelers.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("")}</select>
            </div>
          ` : `
            <div class="form-field">
              <label>備註</label>
              <input name="note" placeholder="選填提醒">
            </div>
          `}
          <div class="form-field span-4" style="flex-direction:row;justify-content:flex-end;">
            <button class="btn btn-primary" type="submit">＋ 新增項目</button>
          </div>
        </form>
      </div>

      <div class="filter-pills">
        ${categories.map((c) => `<button class="filter-pill ${UI.packingCategory === c ? "active" : ""}" data-pk-cat="${esc(c)}" type="button">${esc(c)}</button>`).join("")}
      </div>

      <div class="check-list">
        ${listHtml || `<div class="empty-state">此分類目前沒有項目</div>`}
      </div>
    `;

    panel.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.packingSubTab = btn.dataset.subtab;
        UI.packingCategory = "全部";
        renderTabPacking();
      });
    });
    panel.querySelectorAll("[data-pk-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.packingCategory = btn.dataset.pkCat;
        renderTabPacking();
      });
    });
    panel.querySelector("#addItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      Sync.state[colName].unshift({
        id: uid(isPacking ? "pk" : "td"),
        text: fd.get("text").trim(),
        category: (fd.get("category") || "其他").trim(),
        assignee: isPacking ? fd.get("assignee") : undefined,
        note: !isPacking ? (fd.get("note") || "").trim() : "",
        links: [],
        checked: false,
        updatedAt: Date.now()
      });
      Sync.commit();
      showToast("已新增項目！");
    });
    panel.querySelectorAll("[data-toggle-item]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const it = Sync.state[colName].find((x) => x.id === cb.dataset.toggleItem);
        if (it) { it.checked = cb.checked; it.updatedAt = Date.now(); Sync.commit(); }
      });
    });
    panel.querySelectorAll("[data-edit-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isPacking) UI.editingPackingId = btn.dataset.editItem;
        else UI.editingTodoId = btn.dataset.editItem;
        renderTabPacking();
      });
    });
    panel.querySelectorAll("[data-cancel-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        UI.editingPackingId = null;
        UI.editingTodoId = null;
        renderTabPacking();
      });
    });
    panel.querySelectorAll("[data-save-item]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const it = Sync.state[colName].find((x) => x.id === form.dataset.saveItem);
        if (it) {
          const fd = new FormData(form);
          it.text = fd.get("text").trim();
          it.note = (fd.get("note") || "").trim();
          if (isPacking && fd.get("assignee")) it.assignee = fd.get("assignee");
          it.updatedAt = Date.now();
          UI.editingPackingId = null;
          UI.editingTodoId = null;
          Sync.commit();
          showToast("已儲存編輯！");
        }
      });
    });
    panel.querySelectorAll("[data-del-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = Sync.state[colName].find((x) => x.id === btn.dataset.delItem);
        if (it && confirm(`確定刪除「${it.text}」？`)) {
          it._deleted = true;
          it.updatedAt = Date.now();
          Sync.commit();
          showToast("已刪除項目");
        }
      });
    });
  }

  /* ============================================================
   * Tab 6: 必拍景點＆美食打卡（拍立得相片牆＋上傳照片）
   * ============================================================ */
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("讀取照片失敗"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("不支援的圖片格式"));
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderTabCheckins() {
    const all = getActive("checkins");
    const stampedCount = all.filter((c) => c.checkedIn).length;
    const pct = all.length ? Math.round((stampedCount / all.length) * 100) : 0;

    const list = all.filter((c) => {
      if (UI.checkinFilter === "spot") return c.type === "spot";
      if (UI.checkinFilter === "food") return c.type === "food";
      if (UI.checkinFilter === "done") return c.checkedIn;
      if (UI.checkinFilter === "todo") return !c.checkedIn;
      return true;
    });

    const cardsHtml = list.map((c) => {
      const photos = Array.isArray(c.photos) ? c.photos : [];
      const cover = photos.length ? photos[0].dataUrl : (c.defaultImage || "assets/cover-seoul.jpg");
      const stars = [1, 2, 3, 4, 5].map((n) => `
        <button class="star-btn ${n <= (c.rating || 0) ? "filled" : ""}" data-rate="${esc(c.id)}" data-val="${n}" type="button" title="${n} 顆星">★</button>
      `).join("");

      return `
        <article class="polaroid">
          <div class="pol-media" data-zoom="${esc(cover)}" data-cap="${esc(c.title)}">
            <img src="${esc(cover)}" alt="${esc(c.title)}" loading="lazy">
            ${c.checkedIn ? `<div class="pol-stamp"><strong>已打卡 ✓</strong><span>${esc(c.checkedInAt || "")}</span></div>` : ""}
          </div>
          <div class="pol-meta-row">
            <span class="badge ${c.type === "food" ? "badge-warn" : "badge-ok"}">${c.type === "food" ? "🍜 必吃美食" : "📸 必拍景點"}</span>
            <span style="color:var(--ink-muted);font-weight:700;">${esc(c.day || "")}</span>
          </div>
          <h4 class="pol-title">${esc(c.title)}</h4>
          <div class="pol-sub">${esc(c.subtitle || "")}</div>
          ${c.mustDo ? `<div class="pol-must">💡 ${esc(c.mustDo)}</div>` : ""}

          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${c.checkedIn ? "btn-secondary" : "btn-primary"}" data-stamp="${esc(c.id)}" type="button">
              ${c.checkedIn ? "✓ 取消打卡" : "🔖 蓋章打卡"}
            </button>
            <div class="star-row">${stars}</div>
          </div>

          <textarea class="pol-memo" placeholder="寫下打卡心得、推薦必點或拍照角度…" data-ck-memo="${esc(c.id)}">${esc(c.memo || "")}</textarea>

          ${photos.length ? `
            <div class="thumb-strip">
              ${photos.map((p) => `
                <div class="thumb-item">
                  <img src="${esc(p.dataUrl)}" alt="上傳照片" data-zoom="${esc(p.dataUrl)}" data-cap="${esc(c.title)}">
                  <button class="thumb-del" data-del-photo="${esc(c.id)}" data-photo-id="${esc(p.id)}" type="button" title="刪除照片">×</button>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <label class="upload-label">
              📷 新增照片
              <input type="file" accept="image/*" multiple data-upload="${esc(c.id)}">
            </label>
            ${c.isCustom ? `<button class="btn btn-sm btn-danger" data-del-ck="${esc(c.id)}" type="button">刪除</button>` : ""}
          </div>
          ${renderLinks(c.links)}
        </article>
      `;
    }).join("");

    const panel = document.getElementById("tab-checkins");
    panel.innerHTML = `
      <div class="section-head">
        <h2>📸 必拍景點＆美食打卡牆</h2>
        <button class="btn btn-sm btn-primary" id="addCheckinBtn" type="button">＋ 新增打卡地點／美食</button>
      </div>

      <div class="progress-box">
        <div class="progress-top">
          <span>首爾打卡印章蒐集進度</span>
          <span>已蒐集 ${stampedCount} / ${all.length} 枚（${pct}%）</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="filter-pills">
        <button class="filter-pill ${UI.checkinFilter === "all" ? "active" : ""}" data-ck-filter="all" type="button">全部 (${all.length})</button>
        <button class="filter-pill ${UI.checkinFilter === "spot" ? "active" : ""}" data-ck-filter="spot" type="button">📸 必拍景點</button>
        <button class="filter-pill ${UI.checkinFilter === "food" ? "active" : ""}" data-ck-filter="food" type="button">🍜 必吃美食</button>
        <button class="filter-pill ${UI.checkinFilter === "done" ? "active" : ""}" data-ck-filter="done" type="button">✓ 已打卡 (${stampedCount})</button>
        <button class="filter-pill ${UI.checkinFilter === "todo" ? "active" : ""}" data-ck-filter="todo" type="button">○ 未打卡</button>
      </div>

      <div class="polaroid-grid">${cardsHtml || `<div class="empty-state">目前沒有符合篩選的打卡項目</div>`}</div>
    `;

    panel.querySelector("#addCheckinBtn").addEventListener("click", openAddCheckinModal);
    panel.querySelectorAll("[data-ck-filter]").forEach((btn) => {
      btn.addEventListener("click", () => { UI.checkinFilter = btn.dataset.ckFilter; renderTabCheckins(); });
    });
    panel.querySelectorAll("[data-zoom]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.classList.contains("thumb-del")) return;
        openLightbox(el.dataset.zoom, el.dataset.cap);
      });
    });
    panel.querySelectorAll("[data-stamp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = Sync.state.checkins.find((x) => x.id === btn.dataset.stamp);
        if (c) {
          c.checkedIn = !c.checkedIn;
          c.checkedInAt = c.checkedIn ? new Date().toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" }) : null;
          c.updatedAt = Date.now();
          Sync.commit();
          showToast(c.checkedIn ? `🎉 蓋章打卡「${c.title}」！` : "已取消打卡");
        }
      });
    });
    panel.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = Sync.state.checkins.find((x) => x.id === btn.dataset.rate);
        if (c) { c.rating = Number(btn.dataset.val); c.updatedAt = Date.now(); Sync.commit(); }
      });
    });
    panel.querySelectorAll("[data-ck-memo]").forEach((ta) => {
      ta.addEventListener("change", () => {
        const c = Sync.state.checkins.find((x) => x.id === ta.dataset.ckMemo);
        if (c) { c.memo = ta.value.trim(); c.updatedAt = Date.now(); Sync.commit(); showToast("已儲存心得筆記"); }
      });
    });
    panel.querySelectorAll("[data-upload]").forEach((inp) => {
      inp.addEventListener("change", async () => {
        const c = Sync.state.checkins.find((x) => x.id === inp.dataset.upload);
        if (!c || !inp.files || !inp.files.length) return;
        showToast("照片壓縮處理中…");
        try {
          if (!Array.isArray(c.photos)) c.photos = [];
          for (const file of Array.from(inp.files)) {
            const dataUrl = await compressImage(file);
            c.photos.push({ id: uid("ph"), dataUrl, addedAt: Date.now() });
          }
          c.checkedIn = true;
          c.checkedInAt = c.checkedInAt || new Date().toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" });
          c.updatedAt = Date.now();
          Sync.commit();
          showToast(`已新增 ${inp.files.length} 張照片並自動打卡！`);
        } catch (err) {
          showToast("照片上傳失敗：" + err.message);
        }
      });
    });
    panel.querySelectorAll("[data-del-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = Sync.state.checkins.find((x) => x.id === btn.dataset.delPhoto);
        if (c && Array.isArray(c.photos)) {
          c.photos = c.photos.filter((p) => p.id !== btn.dataset.photoId);
          c.updatedAt = Date.now();
          Sync.commit();
          showToast("已移除照片");
        }
      });
    });
    panel.querySelectorAll("[data-del-ck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = Sync.state.checkins.find((x) => x.id === btn.dataset.delCk);
        if (c && confirm(`刪除打卡地點「${c.title}」？`)) {
          c._deleted = true;
          c.updatedAt = Date.now();
          Sync.commit();
          showToast("已刪除打卡項目");
        }
      });
    });
  }

  function openAddCheckinModal() {
    openModal("＋ 新增打卡地點／美食", `
      <form id="ckForm" class="form-grid">
        <div class="form-field span-2">
          <label>類型</label>
          <select name="type">
            <option value="spot">📸 必拍景點</option>
            <option value="food">🍜 必吃美食</option>
          </select>
        </div>
        <div class="form-field span-2">
          <label>所屬日期</label>
          <input name="day" placeholder="例如：Day 3 · 01/02">
        </div>
        <div class="form-field span-4">
          <label>名稱 *</label>
          <input name="title" required placeholder="例如：London Bagel Museum">
        </div>
        <div class="form-field span-4">
          <label>副標／簡介</label>
          <input name="subtitle" placeholder="地點特色">
        </div>
        <div class="form-field span-4">
          <label>必拍／必點筆記</label>
          <input name="mustDo" placeholder="推薦菜色或拍照角度">
        </div>
        <div class="form-field span-4">
          <label>地圖網址（選填）</label>
          <input name="mapUrl" type="url" placeholder="https://maps.google.com/...">
        </div>
        <div class="form-field span-4" style="flex-direction:row;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn" id="cancelCk">取消</button>
          <button type="submit" class="btn btn-primary">加入打卡牆</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#cancelCk").addEventListener("click", closeModal);
      body.querySelector("#ckForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const type = fd.get("type");
        const mapUrl = (fd.get("mapUrl") || "").trim();
        Sync.state.checkins.unshift({
          id: uid("ck"),
          type,
          day: (fd.get("day") || "彈性").trim(),
          title: fd.get("title").trim(),
          subtitle: (fd.get("subtitle") || "").trim(),
          mustDo: (fd.get("mustDo") || "").trim(),
          defaultImage: type === "food" ? "assets/spot-food.jpg" : "assets/cover-seoul.jpg",
          links: mapUrl ? [{ label: "地圖連結", url: mapUrl, type: "gmap" }] : [],
          checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [],
          isCustom: true,
          updatedAt: Date.now()
        });
        Sync.commit();
        closeModal();
        showToast("已加入打卡牆！");
      });
    });
  }

  /* ============================================================
   * Modals: 旅伴管理 ＆ 多人共編設定
   * ============================================================ */
  function openTravelersModal() {
    const travelers = Sync.state.travelers || DATA.TRIP_META.defaultTravelers;
    openModal("👥 管理同行旅伴名單", `
      <p class="section-note" style="margin-top:0;">修改名單後會自動同步至「記帳付款人」、「分攤計算」與「行李負責人」。</p>
      <div id="travelerList" style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
        ${travelers.map((t, i) => `
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="text" value="${esc(t)}" data-t-idx="${i}" style="flex:1;padding:8px 10px;border:2px solid var(--border-soft);border-radius:12px;">
            ${travelers.length > 1 ? `<button class="btn btn-sm btn-danger" data-t-del="${i}" type="button">移除</button>` : ""}
          </div>
        `).join("")}
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <input id="newTravelerInp" type="text" placeholder="輸入新旅伴暱稱" style="flex:1;padding:8px 10px;border:2px solid var(--border-soft);border-radius:12px;">
        <button class="btn btn-secondary" id="addTravelerBtn" type="button">＋ 新增旅伴</button>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn" id="cancelTr" type="button">關閉</button>
        <button class="btn btn-primary" id="saveTr" type="button">儲存名單</button>
      </div>
    `, (body) => {
      body.querySelector("#cancelTr").addEventListener("click", closeModal);
      body.querySelector("#addTravelerBtn").addEventListener("click", () => {
        const name = body.querySelector("#newTravelerInp").value.trim();
        if (!name) return;
        Sync.state.travelers.push(name);
        Sync.state.travelersUpdatedAt = Date.now();
        Sync.commit();
        openTravelersModal();
      });
      body.querySelectorAll("[data-t-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.tDel);
          if (Sync.state.travelers.length > 1) {
            Sync.state.travelers.splice(idx, 1);
            Sync.state.travelersUpdatedAt = Date.now();
            Sync.commit();
            openTravelersModal();
          }
        });
      });
      body.querySelector("#saveTr").addEventListener("click", () => {
        const names = Array.from(body.querySelectorAll("[data-t-idx]"))
          .map((inp) => inp.value.trim())
          .filter(Boolean);
        if (!names.length) { showToast("至少需保留一位旅伴"); return; }
        Sync.state.travelers = names;
        Sync.state.travelersUpdatedAt = Date.now();
        Sync.commit();
        closeModal();
        showToast("已更新旅伴名單！");
      });
    });
  }

  function openSyncModal() {
    const modeLabels = {
      local: "本機儲存模式（離線可用，可匯出／匯入 JSON 備份）",
      server: "本地即時共編模式（已自動連線至 server.py，同一 Wi-Fi 手機開啟同網址即可即時共編！）",
      firebase: "Firebase 雲端共編模式（跨網路與旅伴即時同步）"
    };
    const inviteLink = Sync.getInviteLink();

    openModal("🔄 多人即時共編與資料備份", `
      <div style="padding:12px 14px;background:var(--secondary-soft);border:1.8px solid var(--secondary);border-radius:14px;font-size:0.86rem;margin-bottom:16px;">
        <strong>目前狀態：</strong>${esc(Sync.status.text)}<br>
        <span style="color:var(--ink-soft);font-size:0.8rem;">${esc(modeLabels[Sync.mode] || "")}</span>
      </div>

      <h4 style="margin:0 0 6px;">方式一：同 Wi-Fi／本地共編伺服器（免註冊）</h4>
      <p class="section-note" style="margin:0 0 12px;">
        在電腦執行 <code>python3 server.py</code>，手機與電腦連同一組 Wi-Fi 後開啟終端機顯示的區網網址，記帳、行李勾選、打卡與行程筆記就會<strong>即時自動同步</strong>至 <code>shared_data.json</code>！
      </p>

      <h4 style="margin:0 0 6px;">方式二：Firebase Realtime Database 雲端共編（出國 4G/5G 即時共編）</h4>
      <form id="fbForm" class="form-grid" style="margin-bottom:14px;">
        <div class="form-field span-4">
          <label>Firebase Realtime Database 網址</label>
          <input name="fbUrl" placeholder="https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app" value="${esc(Sync.config.firebaseUrl || "")}">
        </div>
        <div class="form-field span-4">
          <label>共同房間代碼（Room ID）</label>
          <input name="roomId" placeholder="seoul-2026-ny" value="${esc(Sync.config.roomId || "seoul-2026-ny")}">
        </div>
        <div class="form-field span-4" style="flex-direction:row;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" type="submit">🔗 連線並同步雲端</button>
          ${Sync.mode === "firebase" ? `<button class="btn btn-danger" type="button" id="fbDisconnect">中斷雲端</button>` : ""}
        </div>
      </form>

      <div style="padding:10px 12px;background:var(--bg-tint);border:1.5px dashed var(--border-soft);border-radius:12px;margin-bottom:14px;">
        <div style="font-size:0.78rem;font-weight:800;margin-bottom:4px;">📩 分享給旅伴的邀請連結（點開即自動加入房間）</div>
        <div style="display:flex;gap:6px;">
          <input type="text" readonly value="${esc(inviteLink)}" style="flex:1;padding:6px 8px;border-radius:8px;border:1.5px solid var(--border-soft);font-size:0.78rem;">
          <button class="btn btn-sm btn-secondary" type="button" id="copyInvite">複製</button>
        </div>
      </div>

      <h4 style="margin:0 0 6px;">方式三：手動備份與合併（JSON）</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <button class="btn btn-sm" id="exportJsonBtn" type="button">📤 匯出全部資料（JSON）</button>
        <label class="btn btn-sm" style="cursor:pointer;">
          📥 匯入並合併 JSON
          <input type="file" accept="application/json" id="importJsonInp" style="display:none;">
        </label>
        <button class="btn btn-sm btn-danger" id="resetAllBtn" type="button">還原初始資料</button>
      </div>
    `, (body) => {
      body.querySelector("#fbForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const res = await Sync.connectFirebase(fd.get("fbUrl"), fd.get("roomId"));
        if (res.ok) {
          showToast(res.mode === "firebase" ? "已連線雲端共編！" : "已切換回本機／伺服器模式");
          openSyncModal();
        } else {
          showToast("連線失敗：" + res.error);
        }
      });
      const disc = body.querySelector("#fbDisconnect");
      if (disc) disc.addEventListener("click", () => {
        Sync.disconnectFirebase();
        showToast("已中斷 Firebase 雲端連線");
        closeModal();
      });
      body.querySelector("#copyInvite").addEventListener("click", () => {
        navigator.clipboard?.writeText(inviteLink).then(() => showToast("已複製邀請連結！貼到 LINE 給旅伴吧"));
      });
      body.querySelector("#exportJsonBtn").addEventListener("click", () => {
        Sync.exportJson();
        showToast("已下載 JSON 備份檔");
      });
      body.querySelector("#importJsonInp").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            Sync.importJsonText(r.result);
            showToast("已成功匯入並智慧合併資料！");
            closeModal();
          } catch (err) {
            showToast("匯入失敗：" + err.message);
          }
        };
        r.readAsText(file);
      });
      body.querySelector("#resetAllBtn").addEventListener("click", () => {
        if (confirm("確定要還原成初始行程預設資料嗎？（建議先匯出 JSON 備份）")) {
          Sync.resetAll();
          closeModal();
          showToast("已還原為初始資料");
        }
      });
    });
  }

  function renderCreditCardGuideHtml(compact) {
    const g = DATA.CREDIT_CARD_GUIDE;
    if (!g) return "";
    const cardsHtml = g.cards.map((c) => `
      <div class="cc-row tone-${esc(c.tone || "muted")}">
        <span class="cc-rank">${esc(c.rank)}</span>
        <div class="cc-body">
          <div class="cc-name">${esc(c.name)}</div>
          <div class="cc-meta">
            <span class="cc-reward">✨ ${esc(c.reward)}</span>
            <span class="cc-cap">｜上限：${esc(c.cap)}</span>
          </div>
          <div class="cc-scene">${esc(c.scene)}</div>
        </div>
      </div>
    `).join("");

    const tipsHtml = g.keyTips.map((t) => `
      <div class="cc-tip-card">
        <h4>${esc(t.title)}</h4>
        <ul>${t.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>
    `).join("");

    const preHtml = g.preCheck.map((p) => `
      <div class="cc-precheck-item">
        <span class="badge badge-ok" style="flex-shrink:0;">${esc(p.bank)}</span>
        <span>${esc(p.text)}</span>
      </div>
    `).join("");

    return `
      <p class="cc-summary">💡 ${esc(g.summary)}</p>
      <div class="cc-list">${cardsHtml}</div>
      <div class="cc-tip-grid" style="${compact ? "grid-template-columns:1fr;" : ""}">${tipsHtml}</div>
      <div class="cc-precheck">
        <h4>✅ 出發前快速確認清單（已同步加入「行李準備 → 行前待辦」）</h4>
        ${preHtml}
      </div>
    `;
  }

  function openCardsModal() {
    openModal("💳 韓國實戰刷卡順序速查", renderCreditCardGuideHtml(true));
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    applyTheme(Sync.state.theme);
    renderHero();
    updateCountdown();
    setInterval(updateCountdown, 30000);
    renderActiveTab();

    // Navigation bindings
    document.querySelectorAll(".nav-btn, .mnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Theme switcher
    document.querySelectorAll(".theme-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        Sync.state.theme = btn.dataset.theme;
        Sync.state.themeUpdatedAt = Date.now();
        applyTheme(btn.dataset.theme);
        Sync.commit();
        showToast(`已切換色系：${btn.title}`);
      });
    });

    // Top bar modals
    document.getElementById("syncBtn").addEventListener("click", openSyncModal);
    document.getElementById("travelersBtn").addEventListener("click", openTravelersModal);
    const cardsBtn = document.getElementById("cardsBtn");
    if (cardsBtn) cardsBtn.addEventListener("click", openCardsModal);

    // Modal & lightbox close
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    // Reactive Sync updates
    Sync.onStateChange(() => {
      applyTheme(Sync.state.theme);
      renderHero();
      renderActiveTab();
    });
    Sync.onStatusChange((st) => {
      const btn = document.getElementById("syncBtn");
      btn.setAttribute("data-level", st.level || "local");
      document.getElementById("syncText").textContent = st.text;
    });

    Sync.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
