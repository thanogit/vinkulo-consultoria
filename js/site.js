(function () {
  function track(eventName, detail) {
    var payload = Object.assign({ event: eventName }, detail || {});
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (window.console && console.info) {
      console.info("[vinkulo]", eventName, detail || {});
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest(
      "a[href*='wa.me'], a.fab-whatsapp, a.botao--whatsapp"
    );
    if (!link) return;
    track("whatsapp_click", {
      page: location.pathname.split("/").pop() || "index.html",
      href: link.href
    });
  });

  document.querySelectorAll(".form-contato").forEach(function (form) {
    form.addEventListener("submit", function () {
      track("form_submit", {
        page: location.pathname.split("/").pop() || "index.html",
        assunto: form.getAttribute("data-assunto") || ""
      });
    });
  });

  document.querySelectorAll("[data-trilha-stepper]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(
      root.querySelectorAll("[data-trilha-tab]")
    );
    var panels = Array.prototype.slice.call(
      root.querySelectorAll("[data-trilha-painel]")
    );
    if (!tabs.length || !panels.length) return;

    function activate(index, moveFocus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.classList.toggle("is-ativo", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        if (on && moveFocus) tab.focus();
      });
      panels.forEach(function (panel, i) {
        var on = i === index;
        panel.classList.toggle("is-ativo", on);
        if (on) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "");
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(index, false);
      });
      tab.addEventListener("keydown", function (event) {
        var next = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          next = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          next = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = tabs.length - 1;
        } else {
          return;
        }
        event.preventDefault();
        activate(next, true);
      });
    });
  });
})();
