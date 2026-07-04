/* ============================================================================
   main.js — reads config.js and draws the page.
   You should not need to edit this file. Change content in config.js.
   ============================================================================ */

(function () {
  var cfg = window.SITE_CONFIG || {};

  /* ---- helpers ---------------------------------------------------------- */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // turn a URL + label into a safe link
  function link(href, label, cls) {
    return '<a class="' + (cls || "") + '" href="' + esc(href) + '">' + esc(label) + "</a>";
  }

  /* ---- 1. apply theme + fonts from config ------------------------------- */
  function applyTheme() {
    var t = cfg.theme || {};
    var f = cfg.fonts || {};
    var r = document.documentElement.style;
    if (t.background) r.setProperty("--bg", t.background);
    if (t.text)       r.setProperty("--text", t.text);
    if (t.muted)      r.setProperty("--muted", t.muted);
    if (t.border)     r.setProperty("--border", t.border);
    if (t.accent)     r.setProperty("--accent", t.accent);
    if (f.heading)    r.setProperty("--font-heading", f.heading);
    if (f.body)       r.setProperty("--font-body", f.body);
    if (f.mono)       r.setProperty("--font-mono", f.mono);

    if (f.googleFontsHref) {
      var pre = document.createElement("link");
      pre.rel = "preconnect"; pre.href = "https://fonts.gstatic.com"; pre.crossOrigin = "";
      document.head.appendChild(pre);
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = f.googleFontsHref;
      document.head.appendChild(l);
    }
    document.title = (cfg.name || "Home") + (cfg.tagline ? " — " + cfg.tagline : "");
  }

  /* ---- 2. nav ----------------------------------------------------------- */
  function renderNav() {
    var host = el("nav");
    if (!host || !cfg.nav) return;
    var current = document.body.getAttribute("data-page");
    host.innerHTML = cfg.nav.map(function (n) {
      var active = (n.href.indexOf(current) === 0) ? ' aria-current="page"' : "";
      return '<a href="' + esc(n.href) + '"' + active + ">" + esc(n.label) + "</a>";
    }).join("");
  }

  /* ---- 3. socials ------------------------------------------------------- */
  function renderSocials(host) {
    if (!host || !cfg.socials) return;
    host.innerHTML = cfg.socials.map(function (s) {
      return link(s.href, s.label);
    }).join('<span class="dot">·</span>');
  }

  function points(arr) {
    if (!arr || !arr.length) return "";
    return '<ul class="points">' +
      arr.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") +
      "</ul>";
  }

  /* ---- 4. HOME page ----------------------------------------------------- */
  function renderHome() {
    // hero
    var hero = el("hero");
    if (hero) {
      var meta = (cfg.heroMeta || [])
        .map(function (m) { return esc(m); })
        .join('<span class="dot">·</span>');
      hero.innerHTML =
        '<h1 class="hero__name">' + esc(cfg.name) + "</h1>" +
        '<p class="hero__tagline">' + esc(cfg.tagline) + "</p>" +
        (meta ? '<div class="hero__meta">' + meta + "</div>" : "") +
        '<div class="socials" id="socials"></div>';
      renderSocials(el("socials"));
    }

    var out = [];

    // about
    if (cfg.about) {
      out.push(section(cfg.about.label,
        (cfg.about.paragraphs || []).map(function (p) {
          return "<p>" + esc(p) + "</p>";
        }).join("")));
    }

    // research
    if (cfg.research) {
      var r = (cfg.research.items || []).map(function (it) {
        return '<div class="entry">' +
          '<div class="entry__head"><h3 class="entry__title">' + esc(it.title) + "</h3></div>" +
          (it.meta ? '<div class="entry__meta">' + esc(it.meta) + "</div>" : "") +
          points(it.points) +
          "</div>";
      }).join("");
      out.push(section(cfg.research.label, r));
    }

    // experience
    if (cfg.experience) {
      var e = (cfg.experience.items || []).map(function (it) {
        return '<div class="entry">' +
          '<div class="entry__head">' +
            '<h3 class="entry__role">' + esc(it.role) + "</h3>" +
            (it.period ? '<span class="entry__period">' + esc(it.period) + "</span>" : "") +
          "</div>" +
          (it.org ? '<div class="entry__org">' + esc(it.org) + "</div>" : "") +
          points(it.points) +
          "</div>";
      }).join("");
      out.push(section(cfg.experience.label, e));
    }

    // education
    if (cfg.education) {
      var ed = (cfg.education.items || []).map(function (it) {
        return '<div class="edu">' +
          '<div class="edu__degree">' + esc(it.degree) + "</div>" +
          (it.org ? '<div class="edu__org">' + esc(it.org) + "</div>" : "") +
          (it.meta ? '<div class="edu__meta">' + esc(it.meta) + "</div>" : "") +
          "</div>";
      }).join("");
      out.push(section(cfg.education.label, ed));
    }

    // skills
    if (cfg.skills) {
      var sk = (cfg.skills.groups || []).map(function (g) {
        var items = (g.items || []).map(esc).join('<span class="sep">·</span>');
        return '<div class="skill">' +
          '<div class="skill__name">' + esc(g.name) + "</div>" +
          '<div class="skill__items">' + items + "</div>" +
          "</div>";
      }).join("");
      out.push(section(cfg.skills.label, sk));
    }

    el("content").innerHTML = out.join('<hr class="rule">');
  }

  // one section = label in the gutter + body on the right
  function section(label, bodyHTML) {
    return '<section class="section">' +
      '<div class="section__label">' + esc(label || "") + "</div>" +
      '<div class="section__body">' + bodyHTML + "</div>" +
      "</section>";
  }

  /* ---- 5. PLACEHOLDER pages (projects / blog) --------------------------- */
  function renderPlaceholder(data, kind) {
    var host = el("content");
    if (!host || !data) return;

    if (data.comingSoon) {
      host.innerHTML =
        '<div class="placeholder">' +
          '<h1 class="placeholder__title">' + esc(data.label) + "</h1>" +
          '<p class="placeholder__note">' + esc(data.note || "Coming soon.") + "</p>" +
        "</div>";
      return;
    }

    var rows;
    if (kind === "projects") {
      rows = (data.items || []).map(function (p) {
        return '<div class="list-item">' +
          (p.href ? '<a href="' + esc(p.href) + '">' : "") +
          '<div class="list-item__title">' + esc(p.title) + "</div>" +
          (p.meta ? '<div class="list-item__meta">' + esc(p.meta) + "</div>" : "") +
          (p.description ? '<div class="list-item__desc">' + esc(p.description) + "</div>" : "") +
          (p.href ? "</a>" : "") +
          "</div>";
      }).join("");
    } else {
      rows = (data.posts || []).map(function (p) {
        return '<div class="list-item">' +
          (p.href ? '<a href="' + esc(p.href) + '">' : "") +
          '<div class="list-item__title">' + esc(p.title) + "</div>" +
          (p.date ? '<div class="list-item__meta">' + esc(p.date) + "</div>" : "") +
          (p.href ? "</a>" : "") +
          "</div>";
      }).join("");
    }

    host.innerHTML =
      '<section class="section" style="padding-top:70px">' +
        '<div class="section__label">' + esc(data.label) + "</div>" +
        '<div class="section__body">' + (rows || "") + "</div>" +
      "</section>";
  }

  /* ---- 6. footer -------------------------------------------------------- */
  function renderFooter() {
    var host = el("footer");
    if (host && cfg.footer) host.textContent = cfg.footer;
  }

  /* ---- boot ------------------------------------------------------------- */
  function boot() {
    applyTheme();
    renderNav();
    var page = document.body.getAttribute("data-page");
    if (page === "projects.html")      renderPlaceholder(cfg.projectsPage, "projects");
    else if (page === "blog.html")     renderPlaceholder(cfg.blogPage, "blog");
    else                               renderHome();
    renderFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }
})();
