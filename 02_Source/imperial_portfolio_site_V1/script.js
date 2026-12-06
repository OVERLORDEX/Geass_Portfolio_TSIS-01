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
    motto: { cls: "t-key", key: "cmd.motto" }
  };

  var CMD_ALIASES = {
    help: { ru: ["помощь", "справка"], kz: ["көмек"] },
    about: { ru: ["обо-мне", "обомне"], kz: ["туралы"] },
    skills: { ru: ["навыки"], kz: ["дағдылар"] },
    projects: { ru: ["проекты"], kz: ["жобалар"] },
    education: { ru: ["образование"], kz: ["білім"] },
    motto: { ru: ["девиз"], kz: ["ұран"] },
    clear: { ru: ["очистить"], kz: ["тазалау"] }
  };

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

    var resolved = resolveCommand(cmd, lang);

    if (resolved === "clear") {
      terminalOutput.textContent = "";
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
