(function () {
  var DESTINO = "contato@vinkuloconsultoria.com";
  var ORIGIN = "https://vinkuloconsultoria.com";

  function setStatus(form, message, type) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.textContent = message;
    status.classList.remove("form-status--ok", "form-status--erro");
    if (type) status.classList.add("form-status--" + type);
  }

  function ensureHidden(form, name, value) {
    var input = form.querySelector('input[name="' + name + '"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }
    input.value = value;
  }

  function nextUrl() {
    var path = location.pathname.replace(/\/+$/, "");
    var file = path.split("/").pop() || "";
    if (!file || file === "index.html") {
      return ORIGIN + "/?enviado=1#contato";
    }
    return ORIGIN + "/" + file + "?enviado=1#contato";
  }

  if (/[?&]enviado=1(?:&|$)/.test(location.search)) {
    document.querySelectorAll(".form-contato").forEach(function (form) {
      setStatus(
        form,
        "Recebemos sua mensagem. Em breve retornamos o contato.",
        "ok"
      );
    });
    var bloco = document.querySelector("#contato, .bloco-contato");
    if (bloco && typeof bloco.scrollIntoView === "function") {
      bloco.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.querySelectorAll(".form-contato").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof form.reportValidity === "function" && !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var honey =
        form.querySelector('[name="_honey"]') ||
        form.querySelector('[name="bot-field"]');
      if (honey && honey.value) {
        setStatus(
          form,
          "Recebemos sua mensagem. Em breve retornamos o contato.",
          "ok"
        );
        form.reset();
        return;
      }

      form.action = "https://formsubmit.co/" + DESTINO;
      form.method = "POST";
      ensureHidden(
        form,
        "_subject",
        form.getAttribute("data-assunto") || "Contato pelo site"
      );
      ensureHidden(form, "_template", "table");
      ensureHidden(form, "_captcha", "true");
      ensureHidden(form, "_next", nextUrl());

      var botao = form.querySelector('[type="submit"]');
      if (botao) {
        botao.disabled = true;
        botao.textContent = "Enviando…";
      }
      setStatus(form, "Abrindo verificação de segurança…", null);
      form.submit();
    });
  });
})();
