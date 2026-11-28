(function () {
  var DESTINO = "contato@vinkuloconsultoria.com";

  function setStatus(form, message, type) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.textContent = message;
    status.classList.remove("form-status--ok", "form-status--erro");
    if (type) status.classList.add("form-status--" + type);
  }

  function payload(form) {
    var data = new FormData(form);
    var body = {
      _subject: form.getAttribute("data-assunto") || "Contato pelo site",
      _template: "table",
      _captcha: "false"
    };
    data.forEach(function (value, key) {
      if (key === "bot-field" || key === "form-name") return;
      body[key] = value;
    });
    return body;
  }

  document.querySelectorAll(".form-contato").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof form.reportValidity === "function" && !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var honeypot = form.querySelector('[name="bot-field"]');
      if (honeypot && honeypot.value) {
        setStatus(
          form,
          "Recebemos sua mensagem. Em breve retornamos o contato.",
          "ok"
        );
        form.reset();
        return;
      }

      var botao = form.querySelector('[type="submit"]');
      var original = botao ? botao.textContent : "";
      if (botao) {
        botao.disabled = true;
        botao.textContent = "Enviando…";
      }
      setStatus(form, "Enviando sua mensagem…", null);

      fetch("https://formsubmit.co/ajax/" + DESTINO, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload(form))
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) throw new Error("Falha no envio");
          setStatus(
            form,
            "Recebemos sua mensagem. Em breve retornamos o contato.",
            "ok"
          );
          form.reset();
        })
        .catch(function () {
          setStatus(
            form,
            "Não foi possível enviar agora. Tente de novo ou fale pelo WhatsApp.",
            "erro"
          );
        })
        .finally(function () {
          if (botao) {
            botao.disabled = false;
            botao.textContent = original || "Enviar";
          }
        });
    });
  });
})();
