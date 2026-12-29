/* ==========================================================================
   Birthday.exe — Napoleon Edition (Main OS Engine)
   Vanilla JS: Boot sequence, draggable windows, chaotic apps, BSOD prank,
   confetti celebration, interactive 5x VIP Free Pass + PNG download.
   ========================================================================== */

(() => {
  const DATA = window.OS_DATA;
  const AUDIO = window.retroAudio;
  const STORAGE_KEY = "napoleon_os_pass_used_v1";

  const state = {
    zIndex: 20,
    openWindows: new Map(), // id -> { el, tbBtn, title, icon, minimized, maximized }
    activeWindowId: null,
    chaosEnabled: true,
    chaosTimer: null,
    bootDone: false,
    bootSkip: false,
    dodgeCount: 0,
    tarabPlaying: false,
    tarabTrack: 0,
    eqTimer: null,
    taskTimer: null,
    selectedProcessIdx: 0,
    passUsed: loadPassUsed(),
    surpriseTriggered: false
  };

  // DOM refs
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootBarFill = document.getElementById("boot-bar-fill");
  const bootPercent = document.getElementById("boot-percent");
  const bootStatus = document.getElementById("boot-status");
  const bootSkipBtn = document.getElementById("boot-skip-btn");
  const desktop = document.getElementById("desktop");
  const desktopIcons = document.getElementById("desktop-icons");
  const windowLayer = document.getElementById("window-layer");
  const taskbarWindows = document.getElementById("taskbar-windows");
  const startBtn = document.getElementById("start-btn");
  const startMenu = document.getElementById("start-menu");
  const trayClock = document.getElementById("tray-clock");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const chaosToggleBtn = document.getElementById("chaos-toggle-btn");
  const bsodScreen = document.getElementById("bsod-screen");
  const bsodPercent = document.getElementById("bsod-percent");
  const crtOverlay = document.getElementById("crt-overlay");
  const confettiCanvas = document.getElementById("confetti-canvas");

  function loadPassUsed() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 5) {
          return parsed.map(Boolean);
        }
      }
    } catch (_) {}
    return [false, false, false, false, false];
  }

  function savePassUsed() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.passUsed));
    } catch (_) {}
  }

  function isMobile() {
    return window.innerWidth <= 720;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ========================================================================
     1. BOOT SEQUENCE
     ======================================================================== */
  async function runBoot() {
    bootLog.innerHTML = "";
    bootBarFill.style.width = "0%";
    bootPercent.textContent = "0%";
    bootStatus.textContent = "Initializing birthday protocols...";
    state.bootDone = false;
    state.bootSkip = false;

    const lines = DATA.bootLines;
    for (let i = 0; i < lines.length; i++) {
      if (state.bootSkip) break;
      const item = lines[i];
      const div = document.createElement("div");
      div.className = `boot-line ${item.cls || ""}`;
      div.textContent = item.text;
      bootLog.appendChild(div);
      bootLog.scrollTop = bootLog.scrollHeight;

      const pct = Math.min(99, Math.round(((i + 1) / lines.length) * 99));
      bootBarFill.style.width = pct + "%";
      bootPercent.textContent = pct + "%";

      await sleep(i === lines.length - 1 ? 650 : 210);
    }

    if (!state.bootSkip) {
      bootStatus.textContent = "Stuck at 99% (just like your height)...";
      await sleep(850);
      bootBarFill.style.width = "100%";
      bootPercent.textContent = "100%";
      bootStatus.textContent = "Welcome, Napoleon!";
      await sleep(320);
    }

    finishBoot();
  }

  function finishBoot() {
    if (state.bootDone) return;
    state.bootDone = true;
    state.bootSkip = true;
    bootScreen.classList.add("hidden");
    desktop.classList.remove("hidden");
    AUDIO.startup();
    updateClock();
    startChaosLoop();

    // Auto-open Napoleon.exe as a playful welcome!
    setTimeout(() => {
      openApp("napoleon");
    }, 260);
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  bootSkipBtn.addEventListener("click", () => {
    AUDIO.click();
    finishBoot();
  });

  document.addEventListener("keydown", (e) => {
    if (!state.bootDone && (e.key === "Enter" || e.key === " ")) {
      finishBoot();
    }
    if (e.key === "Escape") {
      closeStartMenu();
    }
  });

  /* ========================================================================
     2. DESKTOP ICONS, TASKBAR & START MENU
     ======================================================================== */
  function renderDesktopIcons() {
    desktopIcons.innerHTML = "";
    DATA.desktopIcons.forEach((ic) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "desktop-icon" + (ic.highlight ? " highlight-icon" : "");
      btn.setAttribute("role", "listitem");
      btn.innerHTML = `
        <span class="di-glyph">${ic.icon}</span>
        <span class="di-label">${escapeHtml(ic.label)}</span>
      `;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".desktop-icon").forEach((el) => el.classList.remove("selected"));
        btn.classList.add("selected");
        AUDIO.click();
        if (ic.type === "surprise") {
          triggerBirthdaySurprise();
        } else {
          openApp(ic.id);
        }
      });
      desktopIcons.appendChild(btn);
    });
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    trayClock.textContent = `${hh}:${mm}`;
  }
  setInterval(updateClock, 15000);

  function toggleStartMenu() {
    const willOpen = startMenu.classList.contains("hidden");
    if (willOpen) {
      startMenu.classList.remove("hidden");
      startBtn.classList.add("open");
      startBtn.setAttribute("aria-expanded", "true");
    } else {
      closeStartMenu();
    }
  }

  function closeStartMenu() {
    startMenu.classList.add("hidden");
    startBtn.classList.remove("open");
    startBtn.setAttribute("aria-expanded", "false");
  }

  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    AUDIO.click();
    toggleStartMenu();
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
      closeStartMenu();
    }
  });

  startMenu.querySelectorAll(".start-item").forEach((item) => {
    item.addEventListener("click", () => {
      AUDIO.click();
      closeStartMenu();
      const appId = item.dataset.app;
      const action = item.dataset.action;
      if (appId) openApp(appId);
      if (action === "surprise") triggerBirthdaySurprise();
      if (action === "chaos") spawnChaoticPopup(true);
      if (action === "reboot") rebootSystem();
    });
  });

  soundToggleBtn.addEventListener("click", () => {
    const on = AUDIO.toggle();
    soundToggleBtn.textContent = on ? "🔊" : "🔇";
    soundToggleBtn.classList.toggle("off", !on);
    if (!on && state.tarabPlaying) {
      state.tarabPlaying = false;
      updateTarabUI();
    }
  });

  chaosToggleBtn.addEventListener("click", () => {
    state.chaosEnabled = !state.chaosEnabled;
    chaosToggleBtn.classList.toggle("off", !state.chaosEnabled);
    chaosToggleBtn.title = state.chaosEnabled
      ? "Chaos Mode: ON (click to chill)"
      : "Chaos Mode: OFF (click for chaos)";
    AUDIO.click();
    if (state.chaosEnabled) {
      spawnAlert("Chaos Mode Re-enabled", "⚡", "Oh good, you missed the chaos. Popups are back online.");
    }
  });

  function rebootSystem() {
    stopTarab();
    clearInterval(state.chaosTimer);
    state.openWindows.forEach((_, id) => closeWindow(id));
    desktop.classList.add("hidden");
    bootScreen.classList.remove("hidden");
    runBoot();
  }

  /* ========================================================================
     3. WINDOW MANAGER
     ======================================================================== */
  function createWindow({ id, title, icon, width = 430, height = null, special = false, statusLeft = "Ready", statusRight = "Napoleon OS", contentEl }) {
    if (state.openWindows.has(id)) {
      const existing = state.openWindows.get(id);
      existing.minimized = false;
      existing.el.classList.remove("minimized");
      focusWindow(id);
      return existing;
    }

    const win = document.createElement("section");
    win.className = "os-window" + (special ? " special" : "");
    win.dataset.winId = id;

    const count = state.openWindows.size;
    if (isMobile()) {
      win.style.top = Math.min(72, 16 + (count % 4) * 16) + "px";
      win.style.left = "6px";
      win.style.width = "calc(100vw - 12px)";
    } else {
      const offset = (count % 6) * 28;
      win.style.left = Math.min(window.innerWidth - width - 20, Math.max(120, 150 + offset)) + "px";
      win.style.top = Math.min(window.innerHeight - 280, Math.max(24, 34 + offset)) + "px";
      win.style.width = width + "px";
    }
    if (height) win.style.height = height + "px";

    win.innerHTML = `
      <header class="win-titlebar">
        <div class="win-title"><span>${icon}</span><span>${escapeHtml(title)}</span></div>
        <div class="win-controls">
          <button class="win-ctrl-btn" data-act="min" title="Minimize" type="button">_</button>
          <button class="win-ctrl-btn" data-act="max" title="Maximize" type="button">□</button>
          <button class="win-ctrl-btn" data-act="close" title="Close" type="button">✕</button>
        </div>
      </header>
      <div class="win-body"></div>
      <div class="win-statusbar">
        <span>${escapeHtml(statusLeft)}</span>
        <span>${escapeHtml(statusRight)}</span>
      </div>
    `;

    win.querySelector(".win-body").appendChild(contentEl);

    // Controls
    win.querySelector('[data-act="min"]').addEventListener("click", (e) => {
      e.stopPropagation();
      AUDIO.click();
      minimizeWindow(id);
    });
    win.querySelector('[data-act="max"]').addEventListener("click", (e) => {
      e.stopPropagation();
      AUDIO.click();
      toggleMaximizeWindow(id);
    });
    win.querySelector('[data-act="close"]').addEventListener("click", (e) => {
      e.stopPropagation();
      AUDIO.click();
      closeWindow(id);
    });

    win.addEventListener("mousedown", () => focusWindow(id));
    win.addEventListener("touchstart", () => focusWindow(id), { passive: true });

    // Dragging (desktop)
    const titlebar = win.querySelector(".win-titlebar");
    let dragging = false;
    let startX = 0, startY = 0, origLeft = 0, origTop = 0;

    const onDown = (e) => {
      if (isMobile() || win.classList.contains("maximized")) return;
      if (e.target.closest(".win-ctrl-btn")) return;
      dragging = true;
      focusWindow(id);
      const pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX;
      startY = pt.clientY;
      origLeft = parseFloat(win.style.left) || win.offsetLeft;
      origTop = parseFloat(win.style.top) || win.offsetTop;
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    };

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxLeft = Math.max(0, window.innerWidth - 100);
      const maxTop = Math.max(0, window.innerHeight - 80);
      win.style.left = Math.max(-40, Math.min(maxLeft, origLeft + dx)) + "px";
      win.style.top = Math.max(0, Math.min(maxTop, origTop + dy)) + "px";
    };

    const onUp = () => {
      dragging = false;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };

    titlebar.addEventListener("mousedown", onDown);

    // Taskbar button
    const tbBtn = document.createElement("button");
    tbBtn.type = "button";
    tbBtn.className = "tb-win-btn";
    tbBtn.innerHTML = `<span>${icon}</span><span>${escapeHtml(title)}</span>`;
    tbBtn.addEventListener("click", () => {
      AUDIO.click();
      const rec = state.openWindows.get(id);
      if (!rec) return;
      if (rec.minimized) {
        rec.minimized = false;
        rec.el.classList.remove("minimized");
        focusWindow(id);
      } else if (state.activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    });
    taskbarWindows.appendChild(tbBtn);
    windowLayer.appendChild(win);

    const record = { el: win, tbBtn, title, icon, minimized: false, maximized: false };
    state.openWindows.set(id, record);
    focusWindow(id);
    return record;
  }

  function focusWindow(id) {
    state.zIndex += 1;
    state.activeWindowId = id;
    state.openWindows.forEach((rec, key) => {
      const isActive = key === id;
      rec.el.classList.toggle("active", isActive);
      rec.tbBtn.classList.toggle("active", isActive && !rec.minimized);
      if (isActive) {
        rec.el.style.zIndex = state.zIndex;
      }
    });
  }

  function minimizeWindow(id) {
    const rec = state.openWindows.get(id);
    if (!rec) return;
    rec.minimized = true;
    rec.el.classList.add("minimized");
    rec.tbBtn.classList.remove("active");
    if (state.activeWindowId === id) state.activeWindowId = null;
  }

  function toggleMaximizeWindow(id) {
    const rec = state.openWindows.get(id);
    if (!rec) return;
    rec.maximized = !rec.maximized;
    rec.el.classList.toggle("maximized", rec.maximized);
  }

  function closeWindow(id) {
    const rec = state.openWindows.get(id);
    if (!rec) return;
    if (id === "tarab") stopTarab();
    if (id === "taskmgr" && state.taskTimer) {
      clearInterval(state.taskTimer);
      state.taskTimer = null;
    }
    rec.el.remove();
    rec.tbBtn.remove();
    state.openWindows.delete(id);
    if (state.activeWindowId === id) state.activeWindowId = null;
  }

  /* ========================================================================
     4. ALERT POPUPS & CHAOS MODE
     ======================================================================== */
  let alertCounter = 0;

  function spawnAlert(title, icon, text, special = false) {
    alertCounter += 1;
    const id = `alert-${alertCounter}`;
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <div class="alert-body">
        <div class="alert-icon">${icon}</div>
        <div class="alert-text">${escapeHtml(text)}</div>
      </div>
      <div class="alert-btns">
        <button class="retro-btn" type="button" data-close>Whatever</button>
        <button class="retro-btn primary" type="button" data-close>OK</button>
      </div>
    `;
    wrap.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        AUDIO.click();
        closeWindow(id);
      });
    });

    const winRec = createWindow({
      id,
      title,
      icon,
      width: 340,
      special,
      statusLeft: "System Alert",
      statusRight: "Chaos v3",
      contentEl: wrap
    });

    // Random offset for comedic popups
    if (!isMobile()) {
      const randL = Math.max(40, Math.floor(Math.random() * Math.max(120, window.innerWidth - 380)));
      const randT = Math.max(30, Math.floor(Math.random() * Math.max(120, window.innerHeight - 220)));
      winRec.el.style.left = randL + "px";
      winRec.el.style.top = randT + "px";
    }
    AUDIO.error();
    desktop.classList.remove("shake");
    void desktop.offsetWidth;
    desktop.classList.add("shake");
  }

  function spawnChaoticPopup(force = false) {
    if (!force && (!state.chaosEnabled || !state.bootDone)) return;
    if (!force && document.querySelectorAll('[data-win-id^="alert-"]').length >= 2) return;
    const pool = DATA.chaoticPopups;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    spawnAlert(pick.title, pick.icon, pick.text, Math.random() > 0.5);
  }

  function startChaosLoop() {
    clearInterval(state.chaosTimer);
    state.chaosTimer = setInterval(() => {
      if (state.chaosEnabled && state.bootDone && Math.random() < 0.65) {
        spawnChaoticPopup(false);
      }
    }, 26000);
  }

  /* ========================================================================
     5. APPLICATIONS
     ======================================================================== */
  function openApp(appId) {
    switch (appId) {
      case "napoleon": return openNapoleonApp();
      case "tarab": return openTarabApp();
      case "taskmgr": return openTaskManagerApp();
      case "control": return openControlPanelApp();
      case "recycle": return openFolderApp("recycle", "Recycle_Bin", "🗑️", DATA.recycleItems, true);
      case "secret": return openFolderApp("secret", "DONT_OPEN", "📁", DATA.secretItems, false);
      case "pass": return openFreePassApp();
      case "letter": return openLetterApp();
      default: return;
    }
  }

  // --- Napoleon.exe ---
  function openNapoleonApp() {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="napoleon-banner">
        <div class="napoleon-crown">♛</div>
        <div>
          <h2>Happy ${DATA.age}nd, Napoleon</h2>
          <p>Official Diagnostics for <strong>${escapeHtml(DATA.userName)}</strong> • Born ${DATA.birthdayLabel.replace(/\d{4}/, "2005")}</p>
        </div>
      </div>

      <div class="height-meter bevel-in">
        <div class="meter-row">
          <span>Detected Height</span>
          <span style="color:#b91c1c;">ERROR 404 (Pocket Size)</span>
        </div>
        <div class="ruler-track">
          <div class="ruler-fill"></div>
          <div class="ruler-mark">190cm dream →</div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Age Build</div>
          <div class="stat-val">${DATA.age}.0 (Jan 1)</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Friendship Uptime</div>
          <div class="stat-val">Days (feels like yrs)</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Dark Humor</div>
          <div class="stat-val">Unfiltered</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Judgment Level</div>
          <div class="stat-val">0.0%</div>
        </div>
      </div>

      <div style="font-size:12px;font-weight:700;margin-bottom:5px;">Try to unlock Tall Mode:</div>
      <div class="dodge-arena" id="dodge-arena">
        <button class="retro-btn gold dodge-btn" id="tall-btn" type="button">Activate Tall Mode</button>
      </div>
      <div class="dodge-msg" id="dodge-msg">Go ahead, press it. I dare you.</div>

      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap;">
        <button class="retro-btn" id="open-tarab-shortcut" type="button">📼 Open Tarab</button>
        <button class="retro-btn primary" id="open-surprise-shortcut" type="button">🎁 Open Birthday Surprise</button>
      </div>
    `;

    createWindow({
      id: "napoleon",
      title: "Napoleon.exe",
      icon: "♛",
      width: 440,
      special: true,
      statusLeft: "Short Emperor Mode",
      statusRight: "v22.0",
      contentEl: el
    });

    const arena = el.querySelector("#dodge-arena");
    const tallBtn = el.querySelector("#tall-btn");
    const dodgeMsg = el.querySelector("#dodge-msg");

    const dodge = (e) => {
      if (e) e.preventDefault();
      state.dodgeCount += 1;
      const maxX = Math.max(6, arena.clientWidth - tallBtn.offsetWidth - 8);
      const maxY = Math.max(6, arena.clientHeight - tallBtn.offsetHeight - 8);
      tallBtn.style.left = Math.floor(Math.random() * maxX) + "px";
      tallBtn.style.top = Math.floor(Math.random() * maxY) + "px";
      dodgeMsg.textContent = DATA.dodgeMessages[(state.dodgeCount - 1) % DATA.dodgeMessages.length];
      AUDIO.dodge();
    };

    tallBtn.addEventListener("mouseenter", () => {
      if (!isMobile()) dodge();
    });
    tallBtn.addEventListener("click", dodge);
    tallBtn.addEventListener("touchstart", dodge, { passive: false });

    el.querySelector("#open-tarab-shortcut").addEventListener("click", () => {
      AUDIO.click();
      openApp("tarab");
    });
    el.querySelector("#open-surprise-shortcut").addEventListener("click", () => {
      AUDIO.click();
      triggerBirthdaySurprise();
    });
  }

  // --- Tarab_Player.exe ---
  function openTarabApp() {
    const el = document.createElement("div");
    el.className = "tarab-shell";
    el.innerHTML = `
      <div class="tarab-screen">
        <div class="tarab-top-row">
          <span id="tarab-state-lbl">STOPPED</span>
          <span id="tarab-dur-lbl">--:--</span>
        </div>
        <div class="tarab-track-name" id="tarab-track-name"></div>
        <div class="eq-bars" id="tarab-eq">
          ${Array.from({ length: 14 }).map(() => `<div class="eq-bar"></div>`).join("")}
        </div>
      </div>

      <div class="cassette-deck">
        <div class="reel" id="reel-l"></div>
        <div class="cassette-label">
          <div style="font-weight:700;">CLASSIC TARAB</div>
          <div style="font-size:10px;opacity:0.8;">NAPOLEON TAPE SIDE A</div>
        </div>
        <div class="reel" id="reel-r"></div>
      </div>

      <div class="tarab-controls">
        <button class="retro-btn" id="tarab-prev" type="button">⏮</button>
        <button class="retro-btn gold" id="tarab-play" type="button">▶ Play</button>
        <button class="retro-btn" id="tarab-stop" type="button">■ Stop</button>
        <button class="retro-btn" id="tarab-next" type="button">⏭</button>
        <span style="font-size:10.5px;color:#9ca3af;margin-left:auto;">Hijaz synth loop</span>
      </div>

      <div class="tarab-playlist" id="tarab-playlist"></div>
    `;

    createWindow({
      id: "tarab",
      title: "Tarab_Player.exe",
      icon: "📼",
      width: 410,
      statusLeft: "Vintage Arabic Mode",
      statusRight: "128 kbps",
      contentEl: el
    });

    const pl = el.querySelector("#tarab-playlist");
    DATA.tarabPlaylist.forEach((track, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tarab-pl-item";
      btn.dataset.idx = idx;
      btn.innerHTML = `<span>${escapeHtml(track.title)}</span><span>${track.dur}</span>`;
      btn.addEventListener("click", () => {
        state.tarabTrack = idx;
        startTarab();
      });
      pl.appendChild(btn);
    });

    el.querySelector("#tarab-play").addEventListener("click", () => {
      if (state.tarabPlaying) {
        stopTarab();
      } else {
        startTarab();
      }
    });
    el.querySelector("#tarab-stop").addEventListener("click", () => stopTarab());
    el.querySelector("#tarab-prev").addEventListener("click", () => {
      state.tarabTrack = (state.tarabTrack - 1 + DATA.tarabPlaylist.length) % DATA.tarabPlaylist.length;
      if (state.tarabPlaying) startTarab(); else updateTarabUI();
    });
    el.querySelector("#tarab-next").addEventListener("click", () => {
      state.tarabTrack = (state.tarabTrack + 1) % DATA.tarabPlaylist.length;
      if (state.tarabPlaying) startTarab(); else updateTarabUI();
    });

    updateTarabUI();
  }

  function startTarab() {
    const track = DATA.tarabPlaylist[state.tarabTrack];
    state.tarabPlaying = true;
    AUDIO.startTarab(track.tempo);
    clearInterval(state.eqTimer);
    state.eqTimer = setInterval(() => {
      document.querySelectorAll("#tarab-eq .eq-bar").forEach((bar) => {
        bar.style.height = Math.floor(15 + Math.random() * 82) + "%";
      });
    }, 150);
    updateTarabUI();
  }

  function stopTarab() {
    state.tarabPlaying = false;
    AUDIO.stopTarab();
    clearInterval(state.eqTimer);
    state.eqTimer = null;
    document.querySelectorAll("#tarab-eq .eq-bar").forEach((bar) => {
      bar.style.height = "12%";
    });
    updateTarabUI();
  }

  function updateTarabUI() {
    const track = DATA.tarabPlaylist[state.tarabTrack];
    const nameEl = document.getElementById("tarab-track-name");
    const durEl = document.getElementById("tarab-dur-lbl");
    const stateEl = document.getElementById("tarab-state-lbl");
    const playBtn = document.getElementById("tarab-play");
    const reelL = document.getElementById("reel-l");
    const reelR = document.getElementById("reel-r");

    if (!nameEl) return;
    nameEl.textContent = track.title;
    durEl.textContent = track.dur;
    stateEl.textContent = state.tarabPlaying ? "PLAYING ♪" : "STOPPED";
    playBtn.textContent = state.tarabPlaying ? "⏸ Pause" : "▶ Play";
    reelL.classList.toggle("spin", state.tarabPlaying);
    reelR.classList.toggle("spin", state.tarabPlaying);

    document.querySelectorAll(".tarab-pl-item").forEach((item) => {
      item.classList.toggle("active", Number(item.dataset.idx) === state.tarabTrack);
    });
  }

  // --- Task_Manager.exe ---
  function openTaskManagerApp() {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="bevel-in" style="max-height:220px;overflow-y:auto;">
        <table class="retro-table" id="tm-table">
          <thead>
            <tr>
              <th>Process</th>
              <th>CPU</th>
              <th>RAM</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
      <div class="task-actions">
        <span style="font-size:11.5px;color:#374151;" id="tm-cpu-summary">Total Chaos Load: 98%</span>
        <button class="retro-btn" id="tm-end-btn" type="button">End Task</button>
      </div>
    `;

    createWindow({
      id: "taskmgr",
      title: "Task_Manager.exe",
      icon: "📊",
      width: 460,
      statusLeft: `${DATA.processes.length} processes`,
      statusRight: "Overclocked",
      contentEl: el
    });

    const tbody = el.querySelector("tbody");
    const summary = el.querySelector("#tm-cpu-summary");

    function renderRows() {
      tbody.innerHTML = "";
      DATA.processes.forEach((p, idx) => {
        const jitter = p.cpu === 0 ? 0 : Math.max(1, Math.min(99, p.cpu + Math.floor(Math.random() * 9 - 4)));
        const tr = document.createElement("tr");
        if (idx === state.selectedProcessIdx) tr.classList.add("selected-row");
        tr.innerHTML = `
          <td><strong>${escapeHtml(p.name)}</strong></td>
          <td>${jitter}%</td>
          <td>${escapeHtml(p.mem)}</td>
          <td>${escapeHtml(p.note)}</td>
        `;
        tr.addEventListener("click", () => {
          state.selectedProcessIdx = idx;
          renderRows();
        });
        tbody.appendChild(tr);
      });
      summary.textContent = `Total Chaos Load: ${Math.min(100, 91 + Math.floor(Math.random() * 9))}%`;
    }

    renderRows();
    clearInterval(state.taskTimer);
    state.taskTimer = setInterval(renderRows, 2200);

    el.querySelector("#tm-end-btn").addEventListener("click", () => {
      const p = DATA.processes[state.selectedProcessIdx];
      const msg = DATA.endTaskRefusals[Math.floor(Math.random() * DATA.endTaskRefusals.length)];
      spawnAlert(`Cannot End ${p.name}`, "🛑", msg, true);
    });
  }

  // --- Control_Panel.exe ---
  function openControlPanelApp() {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="cp-item">
        <div class="cp-row">
          <span>Height Adjustment (cm)</span>
          <span id="cp-height-val">152 cm</span>
        </div>
        <input class="cp-slider" id="cp-height-slider" type="range" min="140" max="195" value="152" />
        <div class="cp-desc">Try dragging past 155cm. See what happens.</div>
      </div>

      <div class="cp-item">
        <div class="cp-row">
          <span>Dark Humor Filter</span>
          <button class="retro-btn" id="cp-filter-btn" type="button">OFF</button>
        </div>
        <div class="cp-desc">Censors unhinged jokes and sarcastic roasts.</div>
      </div>

      <div class="cp-item">
        <div class="cp-row">
          <span>Judgment Engine</span>
          <button class="retro-btn" id="cp-judge-btn" type="button">NOT INSTALLED</button>
        </div>
        <div class="cp-desc">Attempt to install judging people for no reason.</div>
      </div>

      <div class="cp-item">
        <div class="cp-row">
          <span>Retro CRT Scanlines</span>
          <button class="retro-btn" id="cp-crt-btn" type="button">OFF</button>
        </div>
        <div class="cp-desc">Actually works! Gives the OS vintage monitor lines.</div>
      </div>
    `;

    createWindow({
      id: "control",
      title: "Control_Panel.exe",
      icon: "⚙️",
      width: 400,
      statusLeft: "System Tweaks",
      statusRight: "Limited Admin",
      contentEl: el
    });

    const slider = el.querySelector("#cp-height-slider");
    const hVal = el.querySelector("#cp-height-val");
    slider.addEventListener("input", () => {
      hVal.textContent = `${slider.value} cm`;
    });
    slider.addEventListener("change", () => {
      if (Number(slider.value) > 155) {
        slider.value = 152;
        hVal.textContent = "152 cm (locked)";
        spawnAlert("Hardware Limit", "📏", "Nice try, Napoleon. Slider snapped right back to reality.");
      }
    });

    el.querySelector("#cp-filter-btn").addEventListener("click", () => {
      spawnAlert("Permission Denied", "💀", "Jahida refused to enable Dark Humor Filter. Respect.");
    });

    el.querySelector("#cp-judge-btn").addEventListener("click", () => {
      spawnAlert("Install Failed", "🤷", "Why would we install Judgment.dll? You literally never judge anyone.");
    });

    const crtBtn = el.querySelector("#cp-crt-btn");
    const isOn = !crtOverlay.classList.contains("hidden");
    crtBtn.textContent = isOn ? "ON" : "OFF";
    crtBtn.addEventListener("click", () => {
      AUDIO.click();
      crtOverlay.classList.toggle("hidden");
      crtBtn.textContent = crtOverlay.classList.contains("hidden") ? "OFF" : "ON";
    });
  }

  // --- Folder / Recycle Bin ---
  function openFolderApp(id, title, icon, items, isRecycle) {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="folder-grid" id="${id}-grid"></div>
      <div class="file-viewer-box hidden" id="${id}-viewer"></div>
      ${
        isRecycle
          ? `<div style="display:flex;justify-content:flex-end;margin-top:10px;">
               <button class="retro-btn" id="empty-bin-btn" type="button">Empty Recycle Bin</button>
             </div>`
          : ""
      }
    `;

    createWindow({
      id,
      title,
      icon,
      width: 420,
      statusLeft: `${items.length} objects`,
      statusRight: isRecycle ? "Questionable stuff" : "Top Secret",
      contentEl: el
    });

    const grid = el.querySelector(`#${id}-grid`);
    const viewer = el.querySelector(`#${id}-viewer`);

    items.forEach((file) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "folder-file";
      btn.innerHTML = `<span class="ff-icon">${file.icon}</span><span>${escapeHtml(file.name)}</span>`;
      btn.addEventListener("click", () => {
        AUDIO.click();
        viewer.classList.remove("hidden");
        viewer.textContent = file.content;
      });
      grid.appendChild(btn);
    });

    if (isRecycle) {
      el.querySelector("#empty-bin-btn").addEventListener("click", () => {
        spawnAlert("Nope.", "🗑️", "You can't delete these memories. Especially the Jan 1 birthday tax.");
      });
    }
  }

  /* ========================================================================
     6. FINAL SURPRISE: BSOD PRANK -> CONFETTI -> 5x VIP PASS + LETTER
     ======================================================================== */
  async function triggerBirthdaySurprise() {
    closeStartMenu();
    if (state.surpriseTriggered) {
      openApp("pass");
      openApp("letter");
      launchConfetti(4200);
      return;
    }

    state.surpriseTriggered = true;
    AUDIO.bsod();
    bsodScreen.classList.remove("hidden");

    for (let p = 0; p <= 100; p += 10) {
      bsodPercent.textContent = `${p}%`;
      await sleep(160);
    }

    await sleep(300);
    bsodScreen.classList.add("hidden");

    AUDIO.celebration();
    launchConfetti(6000);

    // Open both final gifts cleanly
    openApp("pass");
    setTimeout(() => {
      openApp("letter");
      if (!isMobile()) {
        const pRec = state.openWindows.get("pass");
        const lRec = state.openWindows.get("letter");
        if (pRec) {
          pRec.el.style.left = "70px";
          pRec.el.style.top = "44px";
        }
        if (lRec) {
          lRec.el.style.left = Math.min(window.innerWidth - 460, 520) + "px";
          lRec.el.style.top = "54px";
        }
      }
    }, 320);
  }

  // --- 5x VIP Free Pass Card ---
  function openFreePassApp() {
    const el = document.createElement("div");

    function renderPass() {
      const usedCount = state.passUsed.filter(Boolean).length;
      const remaining = 5 - usedCount;
      el.innerHTML = `
        <div class="pass-card">
          <div class="pass-header">
            <div>
              <div class="pass-title">5x VIP FREE PASS</div>
              <div class="pass-sub">Issued to <strong>${escapeHtml(DATA.userName)} (Napoleon)</strong> • Valid ${DATA.birthdayLabel}–All Year</div>
            </div>
            <div class="pass-badge">${remaining} / 5 LEFT</div>
          </div>
          <div style="font-size:11.5px;line-height:1.45;color:#f9fafb;">
            Tap a stamp below to redeem one pass (saved in your browser). Good for:
            a free win in an argument, 24h short-joke immunity, picking our next convo/song, or a mystery favor.
          </div>
          <div class="pass-stamps">
            ${state.passUsed
              .map(
                (used, i) => `
              <button type="button" class="stamp-btn ${used ? "used" : ""}" data-stamp="${i}" title="${escapeHtml(DATA.passIdeas[i])}">
                <span class="stamp-icon">${used ? "✔" : "♛"}</span>
                <span>${used ? "USED" : `PASS #${i + 1}`}</span>
              </button>`
              )
              .join("")}
          </div>
          <div style="font-size:10.5px;color:#fde68a;">
            No expiration until all 5 are stamped. Screenshot or save the card below as proof.
          </div>
        </div>

        <div class="pass-footer-row">
          <button class="retro-btn" id="reset-pass-btn" type="button">Reset Stamps</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="retro-btn" id="read-letter-btn" type="button">💌 Read Letter</button>
            <button class="retro-btn gold" id="download-pass-btn" type="button">💾 Save Card PNG</button>
          </div>
        </div>
      `;

      el.querySelectorAll("[data-stamp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.stamp);
          state.passUsed[idx] = !state.passUsed[idx];
          savePassUsed();
          AUDIO.stamp();
          renderPass();
        });
      });

      el.querySelector("#reset-pass-btn").addEventListener("click", () => {
        AUDIO.click();
        state.passUsed = [false, false, false, false, false];
        savePassUsed();
        renderPass();
      });

      el.querySelector("#read-letter-btn").addEventListener("click", () => {
        AUDIO.click();
        openApp("letter");
      });

      el.querySelector("#download-pass-btn").addEventListener("click", () => {
        AUDIO.click();
        downloadPassCardPng();
      });
    }

    renderPass();

    createWindow({
      id: "pass",
      title: "5x_VIP_Free_Pass.card",
      icon: "🎟️",
      width: 430,
      special: true,
      statusLeft: "Official Gift",
      statusRight: "Redeem 5x",
      contentEl: el
    });
  }

  function downloadPassCardPng() {
    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 460;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, "#1a2b4c");
    grad.addColorStop(1, "#6e1d2e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = "#f2c96d";
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, c.width - 40, c.height - 40);

    ctx.fillStyle = "#f2c96d";
    ctx.font = "bold 42px Courier New, monospace";
    ctx.fillText("♛ 5x VIP FREE PASS", 56, 98);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px Tahoma, sans-serif";
    ctx.fillText(`Issued to: ${DATA.userName} ("${DATA.nickname}")`, 56, 146);

    ctx.font = "20px Tahoma, sans-serif";
    ctx.fillStyle = "#e5e7eb";
    ctx.fillText(`Birthday.exe v${DATA.age}.0 • ${DATA.birthdayLabel}`, 56, 182);

    const remaining = 5 - state.passUsed.filter(Boolean).length;
    ctx.fillStyle = "#d9a441";
    ctx.fillRect(650, 56, 195, 52);
    ctx.fillStyle = "#1c1304";
    ctx.font = "bold 24px Courier New, monospace";
    ctx.fillText(`${remaining} / 5 LEFT`, 682, 91);

    // Stamp boxes
    state.passUsed.forEach((used, i) => {
      const x = 56 + i * 160;
      const y = 228;
      ctx.fillStyle = used ? "#d9a441" : "rgba(0,0,0,0.32)";
      ctx.fillRect(x, y, 138, 128);
      ctx.strokeStyle = used ? "#ffffff" : "#f2c96d";
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 138, 128);

      ctx.fillStyle = used ? "#2b1307" : "#f2c96d";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText(used ? "✔" : "♛", x + 52, y + 66);

      ctx.font = "bold 18px Courier New, monospace";
      ctx.fillText(used ? "USED" : `PASS #${i + 1}`, used ? x + 46 : x + 31, y + 102);
    });

    ctx.fillStyle = "#fde68a";
    ctx.font = "18px Tahoma, sans-serif";
    ctx.fillText("Redeemable for favors, argument wins, 24h short-joke immunity, or 3AM yaps.", 56, 405);

    const link = document.createElement("a");
    link.download = "napoleon-5x-vip-pass.png";
    link.href = c.toDataURL("image/png");
    link.click();
  }

  // --- Read_Me_For_Real.txt (Heartfelt Letter) ---
  function openLetterApp() {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="letter-paper">
        <h3>${escapeHtml(DATA.letter.heading)}</h3>
        ${DATA.letter.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        <div class="letter-sign">${escapeHtml(DATA.letter.signature)}</div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px;">
        <button class="retro-btn gold" id="more-confetti-btn" type="button">🎉 Replay Confetti</button>
      </div>
    `;

    el.querySelector("#more-confetti-btn").addEventListener("click", () => {
      AUDIO.celebration();
      launchConfetti(4200);
    });

    createWindow({
      id: "letter",
      title: DATA.letter.fileName,
      icon: "💌",
      width: 440,
      special: true,
      statusLeft: "Notepad — For Real",
      statusRight: "Happy Birthday",
      contentEl: el
    });
  }

  /* ========================================================================
     7. RETRO CONFETTI ENGINE
     ======================================================================== */
  let confettiAnim = null;

  function launchConfetti(durationMs = 4500) {
    confettiCanvas.classList.remove("hidden");
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#f2c96d", "#d9a441", "#9b2c43", "#58f287", "#60a5fa", "#ffffff"];
    const pieces = Array.from({ length: 130 }).map(() => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height * 0.6,
      w: 6 + Math.random() * 6,
      h: 6 + Math.random() * 8,
      vx: -2 + Math.random() * 4,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vr: -0.15 + Math.random() * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const endTime = Date.now() + durationMs;
    if (confettiAnim) cancelAnimationFrame(confettiAnim);

    function frame() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < confettiCanvas.height + 20) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (Date.now() < endTime || alive) {
        if (Date.now() < endTime) {
          pieces.forEach((p) => {
            if (p.y > confettiCanvas.height + 10) {
              p.y = -20;
              p.x = Math.random() * confettiCanvas.width;
            }
          });
        }
        confettiAnim = requestAnimationFrame(frame);
      } else {
        confettiCanvas.classList.add("hidden");
      }
    }

    frame();
  }

  /* ========================================================================
     8. INIT
     ======================================================================== */
  renderDesktopIcons();
  runBoot();
})();
