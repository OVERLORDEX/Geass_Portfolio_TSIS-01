/* ==========================================================================
   script.js — preferences (theme, motion, language), terminal, nav, reveal
   Depends on the global TRANSLATIONS object from translations.js.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE = { theme: "btc-theme", motion: "btc-motion", lang: "btc-lang" };
  var SUPPORTED_LANGS = ["en", "ru", "kz"];
  var DEFAULT_LANG = "en";

  var doc = document.documentElement;

  /* ---------------- Language ---------------- */

  function detectInitialLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE.lang); } catch (e) { /* ignore */ }
    if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("ru") === 0) return "ru";
    if (nav.indexOf("kk") === 0 || nav.indexOf("kz") === 0) return "kz";
    return DEFAULT_LANG;
  }

  function t(lang, key) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    return dict[key];
  }

  function applyLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;

    doc.setAttribute("lang", lang === "kz" ? "kk" : lang);

    document.title = t(lang, "meta.title");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(lang, "meta.description"));

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = t(lang, nodes[i].getAttribute("data-i18n"));
      if (typeof value === "string") nodes[i].textContent = value;
    }

    var attrNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < attrNodes.length; j++) {
      var aria = t(lang, attrNodes[j].getAttribute("data-i18n-aria"));
      if (typeof aria === "string") attrNodes[j].setAttribute("aria-label", aria);
    }

    var phNodes = document.querySelectorAll("[data-i18n-ph]");
    for (var k = 0; k < phNodes.length; k++) {
      var ph = t(lang, phNodes[k].getAttribute("data-i18n-ph"));
      if (typeof ph === "string") phNodes[k].setAttribute("placeholder", ph);
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-lang") === lang ? "true" : "false");
    }

    try { localStorage.setItem(STORAGE.lang, lang); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  /* ---------------- Theme ---------------- */

  function applyTheme(theme) {
    doc.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    try { localStorage.setItem(STORAGE.theme, theme); } catch (e) { /* ignore */ }
  }

  /* ---------------- Reduced motion ---------------- */

  function applyMotion(mode) {
    doc.setAttribute("data-motion", mode);
    var btn = document.getElementById("motion-toggle");
    if (btn) btn.setAttribute("aria-pressed", mode === "reduced" ? "true" : "false");
    try { localStorage.setItem(STORAGE.motion, mode); } catch (e) { /* ignore */ }
  }

  /* ---------------- Terminal ---------------- */

  var terminalOutput = null;

  function termLine(text, cssClass) {
    var line = document.createElement("div");
    if (cssClass) line.className = cssClass;
    line.textContent = text;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function getTerminalLang() {
    return doc.getAttribute("lang") === "kk" ? "kz" : (doc.getAttribute("lang") || DEFAULT_LANG);
  }

  var COMMANDS = {
    help: { cls: "t-key", key: "cmd.help" },
    about: { cls: "", key: "cmd.about" },
    skills: { cls: "t-key", key: "cmd.skills" },
    projects: { cls: "", key: "cmd.projects" },
    education: { cls: "", key: "cmd.education" },
    motto: { cls: "t-key", key: "cmd.motto" },
    status: { cls: "t-key", key: "cmd.status" },
    awaken: { hidden: true },
    limitless: { hidden: true },
    dominion: { hidden: true },
    theme: { hidden: true },
    lang: { hidden: true },
    goto: { hidden: true }
  };

  var CMD_ALIASES = {
    help: { ru: ["помощь", "справка"], kz: ["көмек"] },
    about: { ru: ["обо-мне", "обомне"], kz: ["туралы"] },
    skills: { ru: ["навыки"], kz: ["дағдылар"] },
    projects: { ru: ["проекты"], kz: ["жобалар"] },
    education: { ru: ["образование"], kz: ["білім"] },
    motto: { ru: ["девиз"], kz: ["ұран"] },
    status: { ru: ["статус"], kz: ["күй"] },
    awaken: { ru: ["пробуждение", "багровое"], kz: ["ояну", "қызылояну"] },
    limitless: { ru: ["безграничная", "лимит"], kz: ["шексіз"] },
    dominion: { ru: ["владычество", "доминион"], kz: ["иелік"] },
    theme: { ru: ["тема"], kz: ["тема"] },
    lang: { ru: ["язык"], kz: ["тіл"] },
    goto: { ru: ["перейти"], kz: ["өту"] },
    clear: { ru: ["очистить"], kz: ["тазалау"] }
  };

  var EYE_COMMANDS = { awaken: "crimson", limitless: "limitless", dominion: "dominion" };
  var LANG_COMMANDS = { en: "en", ru: "ru", kz: "kz" };
  var GOTO_TARGETS = ["home", "about", "projects", "education", "skills", "contact"];

  function resolveCommand(cmd, lang) {
    if (COMMANDS[cmd] || cmd === "clear") return cmd;
    for (var name in CMD_ALIASES) {
      if (CMD_ALIASES[name][lang] && CMD_ALIASES[name][lang].indexOf(cmd) !== -1) return name;
      if (CMD_ALIASES[name].en && CMD_ALIASES[name].en.indexOf(cmd) !== -1) return name;
    }
    return null;
  }

  function runCommand(raw) {
    var lang = getTerminalLang();
    var cmd = raw.trim().toLowerCase();

    termLine("> " + raw, "t-cmd");

    if (cmd === "") return;

    var parts = cmd.split(/\s+/);
    var head = parts[0];
    var arg = parts[1] || "";

    var resolved = resolveCommand(head, lang);

    if (resolved === "clear") {
      terminalOutput.textContent = "";
      return;
    }

    if (resolved === "help") {
      termLine(t(lang, "cmd.help"), "t-key");
      return;
    }

    if (EYE_COMMANDS[resolved]) {
      applyEyeMode(EYE_COMMANDS[resolved]);
      termLine(t(lang, "cmd.energy." + resolved), "t-key");
      return;
    }

    if (resolved === "theme") {
      var nextTheme = doc.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      termLine(t(lang, "cmd.theme." + nextTheme), "t-key");
      return;
    }

    if (resolved === "lang") {
      if (LANG_COMMANDS[arg]) {
        applyLanguage(arg);
        termLine(t(arg, "cmd.lang.set"), "t-key");
      } else {
        termLine(t(lang, "terminal.usage.lang"), "t-err");
      }
      return;
    }

    if (resolved === "goto") {
      if (GOTO_TARGETS.indexOf(arg) !== -1) {
        var target = document.getElementById(arg === "home" ? "home" : arg);
        if (target) {
          target.scrollIntoView({ behavior: doc.getAttribute("data-motion") === "reduced" ? "auto" : "smooth" });
          termLine(t(lang, "cmd.goto.done"), "t-key");
        }
      } else {
        termLine(t(lang, "terminal.usage.goto"), "t-err");
      }
      return;
    }

    if (resolved === "status") {
      var currentLang = (doc.getAttribute("lang") || "").toUpperCase();
      termLine(t(lang, "cmd.status")
        .replace("{theme}", t(lang, doc.getAttribute("data-theme") === "light" ? "opt.light" : "opt.dark"))
        .replace("{lang}", currentLang)
        .replace("{energy}", t(lang, "eye.mode." + (doc.getAttribute("data-energy") || "crimson")))
        .replace("{motion}", t(lang, doc.getAttribute("data-motion") === "reduced" ? "opt.reduced" : "opt.full")), "t-key");
      return;
    }

    if (resolved) {
      var entry = COMMANDS[resolved];
      termLine(t(lang, entry.key), entry.cls || undefined);
      return;
    }

    termLine(t(lang, "terminal.unknown"), "t-err");
  }

  function initTerminal() {
    terminalOutput = document.getElementById("terminal-output");
    var input = document.getElementById("terminal-input");
    if (!terminalOutput || !input) return;

    var history = [];
    var historyIndex = -1;

    termLine(t(getTerminalLang(), "terminal.welcome"), "t-muted");

    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        var value = input.value;
        runCommand(value);
        if (value.trim() !== "" && history[history.length - 1] !== value.trim()) {
          history.push(value.trim());
        }
        historyIndex = history.length;
        input.value = "";
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (history.length > 0 && historyIndex > 0) {
          historyIndex--;
          input.value = history[historyIndex];
        }
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (historyIndex < history.length) {
          historyIndex++;
          input.value = historyIndex === history.length ? "" : history[historyIndex];
        }
      }
    });

    input.addEventListener("focus", function () {
      if (terminalOutput.children.length > 1) {
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }
    });

    initQuickCommands(runCommand);

    document.addEventListener("langchange", function () {
      terminalOutput.textContent = "";
      termLine(t(getTerminalLang(), "terminal.welcome"), "t-muted");
    });
  }

  /* ---------------- Navigation ---------------- */

  function initNav() {
    var toggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    // Scroll-spy: highlight the section currently in view.
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var sections = links.map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    }).filter(Boolean);

    function updateActive() {
      var scrollPos = window.scrollY + (window.innerHeight * 0.35);
      var currentId = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) currentId = sections[i].id;
      }
      for (var j = 0; j < links.length; j++) {
        links[j].classList.toggle("active", links[j].getAttribute("href") === "#" + currentId);
      }
    }
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  /* ---------------- Project filtering ---------------- */

  function initProjectFilters() {
    var bar = document.querySelector(".project-filters");
    var grid = document.getElementById("archive-grid");
    if (!bar || !grid) return;
    var cards = grid.querySelectorAll(".project-card");
    var buttons = bar.querySelectorAll(".filter-btn");

    function applyFilter(filter) {
      var anyVisible = false;
      for (var i = 0; i < cards.length; i++) {
        var show = filter === "all" || cards[i].getAttribute("data-category") === filter;
        cards[i].classList.toggle("is-hidden", !show);
        if (show) anyVisible = true;
      }
      grid.classList.toggle("is-empty", !anyVisible);
      var empty = document.getElementById("archive-empty");
      if (empty) empty.hidden = anyVisible;
      for (var b = 0; b < buttons.length; b++) {
        buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-filter") === filter ? "true" : "false");
      }
    }

    bar.addEventListener("click", function (event) {
      var btn = event.target.closest(".filter-btn");
      if (!btn) return;
      applyFilter(btn.getAttribute("data-filter"));
    });
  }

  /* ---------------- Scroll progress + back to top ---------------- */

  function initScrollExtras() {
    var bar = document.getElementById("scroll-progress-bar");
    var topBtn = document.getElementById("back-to-top");

    function update() {
      var scrollable = doc.scrollHeight - window.innerHeight;
      if (bar && scrollable > 0) {
        bar.style.width = Math.min(100, (window.scrollY / scrollable) * 100) + "%";
      }
      if (topBtn) {
        topBtn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.9);
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    update();

    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: doc.getAttribute("data-motion") === "reduced" ? "auto" : "smooth" });
      });
    }
  }

  /* ---------------- Quick-command buttons ---------------- */

  function initQuickCommands(runCommandFn) {
    var quickBar = document.querySelector(".terminal-quick");
    if (!quickBar) return;
    quickBar.addEventListener("click", function (event) {
      var btn = event.target.closest(".quick-btn");
      if (!btn) return;
      runCommandFn(btn.getAttribute("data-cmd"));
      var input = document.getElementById("terminal-input");
      if (input) input.focus({ preventScroll: true });
    });
  }

  /* ---------------- Imperial Awakening: eye energy modes ---------------- */

  var EYE_MODES = ["crimson", "limitless", "dominion"];
  var EYE_MODE_KEY = "btc-eye-mode";

  function applyEyeMode(mode) {
    if (EYE_MODES.indexOf(mode) === -1) mode = "crimson";
    doc.setAttribute("data-energy", mode);
    var visual = document.getElementById("eye-visual");
    if (visual) visual.setAttribute("data-mode", mode);
    var buttons = document.querySelectorAll(".eye-mode-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-mode") === mode ? "true" : "false");
    }
    try { localStorage.setItem(EYE_MODE_KEY, mode); } catch (e) { /* storage unavailable */ }
  }

  function initEyeModes() {
    var visual = document.getElementById("eye-sigil");
    var saved = null;
    try { saved = localStorage.getItem(EYE_MODE_KEY); } catch (e) { /* ignore */ }
    applyEyeMode(saved && EYE_MODES.indexOf(saved) !== -1 ? saved : "crimson");

    var buttons = document.querySelectorAll(".eye-mode-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyEyeMode(this.getAttribute("data-mode"));
      });
    }

    if (visual) {
      visual.addEventListener("click", function () {
        var current = document.getElementById("eye-visual").getAttribute("data-mode");
        var next = EYE_MODES[(EYE_MODES.indexOf(current) + 1) % EYE_MODES.length];
        applyEyeMode(next);
      });
    }
  }

  /* ---------------- Pointer-following pupil ---------------- */

  function initPupilFollow() {
    var visual = document.getElementById("eye-visual");
    var pupil = document.getElementById("eye-pupil-group");
    if (!visual || !pupil) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (typeof visual.animate !== "function") return;

    var MAX_OFFSET = 7;

    visual.addEventListener("mousemove", function (event) {
      if (doc.getAttribute("data-motion") === "reduced") return;
      var rect = visual.getBoundingClientRect();
      var nx = (event.clientX - rect.left) / rect.width - 0.5;
      var ny = (event.clientY - rect.top) / rect.height - 0.5;
      pupil.style.transform =
        "translate(" + (nx * MAX_OFFSET).toFixed(1) + "px, " + (ny * MAX_OFFSET).toFixed(1) + "px)";
    });

    visual.addEventListener("mouseleave", function () {
      pupil.style.transform = "";
    });
  }

  /* ---------------- Reveal on scroll ---------------- */

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (doc.getAttribute("data-motion") === "reduced" || !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("is-visible");
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  /* ---------------- Wiring ---------------- */

  function init() {
    var initialLang = detectInitialLang();
    applyLanguage(initialLang);
    applyTheme(doc.getAttribute("data-theme") === "light" ? "light" : "dark");
    applyMotion(doc.getAttribute("data-motion") === "reduced" ? "reduced" : "full");

    var langButtons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function () {
        applyLanguage(this.getAttribute("data-lang"));
      });
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = doc.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    var motionBtn = document.getElementById("motion-toggle");
    if (motionBtn) {
      motionBtn.addEventListener("click", function () {
        var next = doc.getAttribute("data-motion") === "reduced" ? "full" : "reduced";
        applyMotion(next);
        if (next === "reduced") {
          var items = document.querySelectorAll(".reveal");
          for (var i = 0; i < items.length; i++) items[i].classList.add("is-visible");
        }
      });
    }

    initTerminal();
    initNav();
    initReveal();
    initPupilFollow();
    initEyeModes();
    initProjectFilters();
    initScrollExtras();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
