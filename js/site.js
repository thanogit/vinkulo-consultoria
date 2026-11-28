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
})();
