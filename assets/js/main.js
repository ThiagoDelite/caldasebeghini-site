// Caldas & Beghini | comportamento do site
(function () {
  var WHATSAPP = "5562982184938";

  // Menu mobile
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Ano no rodapé
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Formulário: envia os dados para o WhatsApp do escritório
  var form = document.getElementById("form-contato");
  if (!form) return;
  var status = document.getElementById("form-status");

  function showStatus(msg) {
    status.textContent = msg;
    status.classList.add("is-visible");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    var whatsapp = form.whatsapp.value.trim();
    var consent = form.consentimento.checked;

    if (!nome || !whatsapp) {
      showStatus("Preencha nome e WhatsApp para enviar.");
      (nome ? form.whatsapp : form.nome).focus();
      return;
    }
    if (!consent) {
      showStatus("Para enviar, marque a autorização de contato e tratamento dos dados.");
      form.consentimento.focus();
      return;
    }

    var linhas = [
      "Olá, vim pelo site da Caldas & Beghini.",
      "",
      "Nome: " + nome,
      "WhatsApp: " + whatsapp
    ];
    var cidade = form.cidade.value.trim();
    if (cidade) linhas.push("Cidade/Estado: " + cidade);
    linhas.push("Assunto: " + form.assunto.value);
    var msg = form.mensagem.value.trim();
    if (msg) linhas.push("", "Mensagem: " + msg);

    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(linhas.join("\n"));
    window.open(url, "_blank", "noopener");
    showStatus("Abrimos o WhatsApp com a sua mensagem. Basta confirmar o envio por lá.");
    form.reset();
  });
})();
