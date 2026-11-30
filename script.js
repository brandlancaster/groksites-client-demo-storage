(function () {
  document.documentElement.classList.add("js");

  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    var close = function () {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        close();
        btn.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  function escapeText(s) {
    return String(s).replace(/[<>&"]/g, "");
  }

  function bindSampleForm(formId, msgId) {
    var form = document.getElementById(formId);
    var msg = document.getElementById(msgId);
    if (!form || !msg) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("[name='name']");
      var name = nameField ? nameField.value : "";
      msg.innerHTML = "<strong>Thanks" + (name ? ", " + escapeText(name) : "") + " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, the office would receive this request.";
      msg.classList.add("show");
      msg.setAttribute("role", "status");
    });
  }

  bindSampleForm("quote-form", "quote-form-msg");
  bindSampleForm("contact-form", "contact-form-msg");

  var grid = document.querySelector("[data-unit-grid]");
  var buttons = document.querySelectorAll("[data-unit-pick]");
  var yardUnits = document.querySelectorAll("[data-yard-unit]");
  if (grid && buttons.length) {
    var select = function (size) {
      var showAll = size === "all";
      grid.classList.toggle("filtered", !showAll);
      grid.querySelectorAll(".unit-card").forEach(function (card) {
        card.classList.toggle("is-on", !showAll && card.getAttribute("data-size") === size);
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-selected", b.getAttribute("data-unit-pick") === size ? "true" : "false");
      });
      yardUnits.forEach(function (u) {
        u.classList.toggle("is-on", !showAll && u.getAttribute("data-yard-unit") === size);
      });
    };
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        select(b.getAttribute("data-unit-pick"));
      });
    });
    yardUnits.forEach(function (u) {
      u.addEventListener("click", function () {
        select(u.getAttribute("data-yard-unit"));
      });
    });
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
