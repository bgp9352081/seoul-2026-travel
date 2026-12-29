/* ============================================================
 * TravelSync — 離線持久化 ＋ 多人即時共編引擎
 * 支援三種模式：
 *   1. server  — 自動偵測同機/區網 server.py (/api/state) 即時共編
 *   2. firebase — Firebase Realtime Database REST 雲端共編（免後端部署）
 *   3. local   — 瀏覽器 LocalStorage ＋ 匯出／匯入合併 JSON 備份
 * 所有陣列與設定皆採「逐筆 id + updatedAt 時間戳」合併，避免互相覆蓋
 * ============================================================ */

(function () {
  const STORAGE_KEY = "seoul_2026_handbook_v1";
  const SYNC_CONFIG_KEY = "seoul_2026_sync_cfg_v1";

  const COLLECTIONS = [
    "expenses",
    "packing",
    "todos",
    "checkins",
    "customStops",
    "customHotels"
  ];

  function createDefaultState() {
    const d = window.TRAVEL_DATA;
    return {
      schemaVersion: 2,
      travelers: d.TRIP_META.defaultTravelers.slice(),
      travelersUpdatedAt: 1000,
      theme: "caramel",
      themeUpdatedAt: 1000,
      rates: Object.assign({}, d.TRIP_META.defaultRates),
      ratesUpdatedAt: 1000,
      customCategories: [],
      customCategoriesUpdatedAt: 1000,
      expenses: d.DEFAULT_EXPENSES.map((x) => Object.assign({}, x)),
      packing: d.DEFAULT_PACKING.map((x) => Object.assign({}, x)),
      todos: d.DEFAULT_TODOS.map((x) => Object.assign({}, x)),
      checkins: d.DEFAULT_CHECKINS.map((x) => Object.assign({}, x, { photos: [] })),
      customStops: [],
      customHotels: [],
      stopStatus: {}, // { [stopId]: { done: bool, updatedAt: number } }
      stopNotes: {},  // { [stopId]: { text: string, updatedAt: number } }
      lastUpdatedAt: 1000
    };
  }

  function mergeById(localArr, remoteArr) {
    const map = new Map();
    const apply = (item) => {
      if (!item || !item.id) return;
      const prev = map.get(item.id);
      const ts = Number(item.updatedAt || 0);
      const prevTs = prev ? Number(prev.updatedAt || 0) : -1;
      if (!prev || ts >= prevTs) {
        map.set(item.id, item);
      }
    };
    (localArr || []).forEach(apply);
    (remoteArr || []).forEach(apply);
    return Array.from(map.values());
  }

  function mergeTimestampedMap(localMap, remoteMap) {
    const out = {};
    const keys = new Set([
      ...Object.keys(localMap || {}),
      ...Object.keys(remoteMap || {})
    ]);
    keys.forEach((k) => {
      const a = localMap && localMap[k];
      const b = remoteMap && remoteMap[k];
      if (a && !b) out[k] = a;
      else if (b && !a) out[k] = b;
      else if (a && b) {
        out[k] = Number(b.updatedAt || 0) > Number(a.updatedAt || 0) ? b : a;
      }
    });
    return out;
  }

  function mergeStates(local, remote) {
    if (!remote || typeof remote !== "object" || Object.keys(remote).length === 0) {
      return local;
    }
    const merged = Object.assign({}, local);

    COLLECTIONS.forEach((col) => {
      merged[col] = mergeById(local[col], remote[col]);
    });

    merged.stopStatus = mergeTimestampedMap(local.stopStatus, remote.stopStatus);
    merged.stopNotes = mergeTimestampedMap(local.stopNotes, remote.stopNotes);

    if (Number(remote.travelersUpdatedAt || 0) > Number(local.travelersUpdatedAt || 0)) {
      merged.travelers = Array.isArray(remote.travelers) && remote.travelers.length
        ? remote.travelers.slice()
        : local.travelers;
      merged.travelersUpdatedAt = remote.travelersUpdatedAt;
    }
    if (Number(remote.ratesUpdatedAt || 0) > Number(local.ratesUpdatedAt || 0)) {
      merged.rates = Object.assign({}, local.rates, remote.rates || {});
      merged.ratesUpdatedAt = remote.ratesUpdatedAt;
    }
    if (Number(remote.customCategoriesUpdatedAt || 0) > Number(local.customCategoriesUpdatedAt || 0)) {
      const set = new Set([...(local.customCategories || []), ...(remote.customCategories || [])]);
      merged.customCategories = Array.from(set);
      merged.customCategoriesUpdatedAt = remote.customCategoriesUpdatedAt;
    } else if (Array.isArray(remote.customCategories)) {
      const set = new Set([...(local.customCategories || []), ...remote.customCategories]);
      merged.customCategories = Array.from(set);
    }

    // Keep user's preferred local theme unless remote is explicitly newer only on first pull
    merged.theme = local.theme || remote.theme || "caramel";
    merged.lastUpdatedAt = Math.max(
      Number(local.lastUpdatedAt || 0),
      Number(remote.lastUpdatedAt || 0)
    );
    return merged;
  }

  function normalizeFirebaseUrl(raw) {
    if (!raw) return "";
    let url = String(raw).trim().replace(/\/+$/, "");
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }
    return url;
  }

  function safeRoomId(raw) {
    return String(raw || "seoul-2026-ny")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "-")
      .slice(0, 64) || "seoul-2026-ny";
  }

  class TravelSyncManager {
    constructor() {
      this.state = this.loadLocal();
      this.config = this.loadConfig();
      this.mode = "local"; // 'local' | 'server' | 'firebase'
      this.status = { mode: "local", text: "本機儲存中", level: "local", lastSyncAt: null };
      this.listeners = { state: [], status: [] };
      this.pollTimer = null;
      this.pushTimer = null;
      this.isSyncing = false;
      this.applyUrlInviteIfPresent();
    }

    onStateChange(fn) { this.listeners.state.push(fn); }
    onStatusChange(fn) { this.listeners.status.push(fn); }

    emitState() {
      this.listeners.state.forEach((fn) => {
        try { fn(this.state); } catch (e) { console.error(e); }
      });
    }

    emitStatus(partial) {
      this.status = Object.assign({}, this.status, partial);
      this.listeners.status.forEach((fn) => {
        try { fn(this.status); } catch (e) { console.error(e); }
      });
    }

    migrateDefaultNames(state) {
      const rename = (name) => (name === "Kevin" ? "Haowen" : name === "weiwen" ? "Weiwen" : name);
      if (Array.isArray(state.travelers)) {
        state.travelers = state.travelers.map(rename);
      }
      if (Array.isArray(state.expenses)) {
        state.expenses.forEach((ex) => {
          if (!ex) return;
          if (ex.payer) ex.payer = rename(ex.payer);
          if (ex.splitType && ex.splitType !== "all") ex.splitType = rename(ex.splitType);
        });
      }
      if (Array.isArray(state.packing)) {
        state.packing.forEach((pk) => {
          if (pk && pk.assignee) pk.assignee = rename(pk.assignee);
        });
      }
      state.schemaVersion = 2;
      return state;
    }

    loadLocal() {
      const def = createDefaultState();
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return def;
        const parsed = JSON.parse(raw);
        const needsRenameMigration = Number(parsed.schemaVersion || 1) < 2;
        const merged = mergeStates(def, parsed);
        if (needsRenameMigration) {
          this.migrateDefaultNames(merged);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch (_) {}
        }
        return merged;
      } catch (e) {
        console.warn("Failed to parse local state, using defaults:", e);
        return def;
      }
    }

    saveLocal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        return true;
      } catch (e) {
        console.warn("localStorage save failed (possibly quota exceeded):", e);
        this.emitStatus({ text: "儲存空間接近上限，請刪除部分照片或匯出備份", level: "error" });
        return false;
      }
    }

    loadConfig() {
      try {
        const raw = localStorage.getItem(SYNC_CONFIG_KEY);
        return raw ? JSON.parse(raw) : { firebaseUrl: "", roomId: "seoul-2026-ny" };
      } catch (e) {
        return { firebaseUrl: "", roomId: "seoul-2026-ny" };
      }
    }

    saveConfig(cfg) {
      this.config = {
        firebaseUrl: normalizeFirebaseUrl(cfg.firebaseUrl || ""),
        roomId: safeRoomId(cfg.roomId || "seoul-2026-ny")
      };
      try {
        localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(this.config));
      } catch (e) {}
    }

    applyUrlInviteIfPresent() {
      try {
        const params = new URLSearchParams(window.location.search);
        const syncUrl = params.get("sync");
        const room = params.get("room");
        if (syncUrl) {
          this.saveConfig({ firebaseUrl: syncUrl, roomId: room || "seoul-2026-ny" });
        } else if (room && this.config.firebaseUrl) {
          this.saveConfig({ firebaseUrl: this.config.firebaseUrl, roomId: room });
        }
      } catch (e) {}
    }

    async init() {
      // Priority 1: Firebase cloud sync if user configured or came via invite link
      if (this.config.firebaseUrl) {
        this.mode = "firebase";
        this.emitStatus({ mode: "firebase", text: "連線雲端共編中…", level: "syncing" });
        await this.pullAndMerge();
        this.startPolling(4000);
        this.bindLifecycle();
        return;
      }

      // Priority 2: Auto-detect local Python co-edit server (/api/state)
      if (location.protocol === "http:" || location.protocol === "https:") {
        const hasServer = await this.probeLocalServer();
        if (hasServer) {
          this.mode = "server";
          this.emitStatus({ mode: "server", text: "共編即時同步中", level: "ok" });
          await this.pullAndMerge();
          this.startPolling(3000);
          this.bindLifecycle();
          return;
        }
      }

      // Priority 3: Offline local storage
      this.mode = "local";
      this.emitStatus({ mode: "local", text: "本機儲存", level: "local" });
    }

    bindLifecycle() {
      window.addEventListener("online", () => this.pullAndMerge());
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") this.pullAndMerge();
      });
    }

    async probeLocalServer() {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 1500);
        const res = await fetch("/api/state", { cache: "no-store", signal: ctrl.signal });
        clearTimeout(tid);
        if (!res.ok) return false;
        const ct = res.headers.get("content-type") || "";
        if (!ct.includes("application/json")) return false;
        return true;
      } catch (e) {
        return false;
      }
    }

    startPolling(ms) {
      if (this.pollTimer) clearInterval(this.pollTimer);
      this.pollTimer = setInterval(() => {
        if (document.visibilityState === "visible") {
          this.pullAndMerge(true);
        }
      }, ms);
    }

    stopPolling() {
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    }

    getFirebaseEndpoint() {
      return `${this.config.firebaseUrl}/rooms/${encodeURIComponent(this.config.roomId)}.json`;
    }

    touch() {
      this.state.lastUpdatedAt = Date.now();
    }

    commit() {
      this.touch();
      this.saveLocal();
      this.emitState();
      this.schedulePush();
    }

    schedulePush() {
      if (this.mode === "local") return;
      if (this.pushTimer) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(() => this.pushState(), 250);
    }

    async pushState() {
      if (this.mode === "local" || this.isSyncing) return;
      this.isSyncing = true;
      try {
        if (this.mode === "server") {
          const res = await fetch("/api/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(this.state)
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const merged = await res.json();
          if (merged && typeof merged === "object" && Object.keys(merged).length) {
            this.state = mergeStates(this.state, merged);
            this.saveLocal();
          }
          this.emitStatus({
            mode: "server",
            text: "共編即時同步中",
            level: "ok",
            lastSyncAt: Date.now()
          });
        } else if (this.mode === "firebase") {
          const endpoint = this.getFirebaseEndpoint();
          // Fetch-merge-put so concurrent companion edits are never overwritten
          const gRes = await fetch(endpoint, { cache: "no-store" });
          if (gRes.ok) {
            const remote = await gRes.json();
            if (remote && typeof remote === "object") {
              this.state = mergeStates(this.state, remote);
              this.saveLocal();
            }
          }
          const pRes = await fetch(endpoint, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(this.state)
          });
          if (!pRes.ok) throw new Error("Firebase HTTP " + pRes.status);
          this.emitStatus({
            mode: "firebase",
            text: "雲端共編已同步",
            level: "ok",
            lastSyncAt: Date.now()
          });
        }
      } catch (e) {
        console.warn("Sync push failed:", e);
        this.emitStatus({
          text: "同步暫停・已本機暫存",
          level: "error"
        });
      } finally {
        this.isSyncing = false;
      }
    }

    async pullAndMerge(silent) {
      if (this.mode === "local" || this.isSyncing) return;
      this.isSyncing = true;
      try {
        let remote = null;
        if (this.mode === "server") {
          const res = await fetch("/api/state", { cache: "no-store" });
          if (!res.ok) throw new Error("HTTP " + res.status);
          remote = await res.json();
        } else if (this.mode === "firebase") {
          const res = await fetch(this.getFirebaseEndpoint(), { cache: "no-store" });
          if (!res.ok) throw new Error("Firebase HTTP " + res.status);
          remote = await res.json();
        }

        const before = JSON.stringify(this.state);
        if (remote && typeof remote === "object" && Object.keys(remote).length > 0) {
          this.state = mergeStates(this.state, remote);
        }
        const after = JSON.stringify(this.state);

        if (after !== before) {
          this.saveLocal();
          this.emitState();
        }

        // If remote is empty, push initial local state up once
        if (!remote || Object.keys(remote).length === 0) {
          this.isSyncing = false;
          await this.pushState();
          return;
        }

        this.emitStatus({
          mode: this.mode,
          text: this.mode === "server" ? "共編即時同步中" : "雲端共編已同步",
          level: "ok",
          lastSyncAt: Date.now()
        });
      } catch (e) {
        if (!silent) console.warn("Sync pull failed:", e);
        this.emitStatus({
          text: "連線失敗・已本機暫存",
          level: "error"
        });
      } finally {
        this.isSyncing = false;
      }
    }

    async connectFirebase(firebaseUrl, roomId) {
      this.saveConfig({ firebaseUrl, roomId });
      if (!this.config.firebaseUrl) {
        this.stopPolling();
        await this.init();
        return { ok: true, mode: this.mode };
      }
      this.mode = "firebase";
      this.emitStatus({ mode: "firebase", text: "連線雲端共編中…", level: "syncing" });
      try {
        const res = await fetch(this.getFirebaseEndpoint(), { cache: "no-store" });
        if (!res.ok) throw new Error("無法連線（HTTP " + res.status + "），請檢查資料庫網址與讀寫規則。");
        const remote = await res.json();
        if (remote && typeof remote === "object") {
          this.state = mergeStates(this.state, remote);
          this.saveLocal();
          this.emitState();
        }
        await this.pushState();
        this.startPolling(4000);
        return { ok: true, mode: "firebase" };
      } catch (e) {
        this.emitStatus({ text: "雲端連線失敗・已本機暫存", level: "error" });
        return { ok: false, error: e.message || String(e) };
      }
    }

    disconnectFirebase() {
      this.saveConfig({ firebaseUrl: "", roomId: this.config.roomId });
      this.stopPolling();
      this.init();
    }

    getInviteLink() {
      const base = window.location.origin + window.location.pathname;
      if (this.mode === "firebase" && this.config.firebaseUrl) {
        const q = new URLSearchParams({
          sync: this.config.firebaseUrl,
          room: this.config.roomId
        });
        return `${base}?${q.toString()}`;
      }
      return base;
    }

    exportJson() {
      const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `首爾跨年旅遊手冊_備份_${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    importJsonText(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object") throw new Error("JSON 格式不正確");
      this.state = mergeStates(this.state, parsed);
      this.commit();
      return this.state;
    }

    resetAll() {
      this.state = createDefaultState();
      this.state.lastUpdatedAt = Date.now();
      this.saveLocal();
      this.emitState();
      this.schedulePush();
    }
  }

  window.TravelSync = new TravelSyncManager();
})();
