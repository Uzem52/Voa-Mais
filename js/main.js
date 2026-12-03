import "./opportunities.js";
import "./search.js";
import "./profile.js";
import "./profile-validation.js";
import "./plan-storage.js";
import "./scroll-effects.js";
import "./icon-pop.js";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("is-open", !isOpen);
  menuButton.innerHTML = `<svg class="icon"><use href="#${isOpen ? "i-menu" : "i-close"}"/></svg>`;
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a") && navigation.classList.contains("is-open")) {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    menuButton.innerHTML = '<svg class="icon"><use href="#i-menu"/></svg>';
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
/* ====== WIDGET DE FEEDBACK: JS ====== */
(function () {
  // >>> CONFIGURE AQUI: URL do seu backend que recebe o feedback (POST, JSON).
  // Enquanto estiver vazio, os feedbacks ficam salvos só no navegador (modo teste).
  // Exemplo: var ENDPOINT = "https://formspree.io/f/xxxxxxxx";
  var ENDPOINT = "https://formspree.io/f/xgaywzwk";

  var nota = 0;
  var $ = function (id) { return document.getElementById(id); };
  var painel = $("fb-painel"), msg = $("fb-msg");

  // Estrelas
  var boxEstrelas = $("fb-estrelas");
  for (var i = 1; i <= 5; i++) {
    (function (n) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = "★"; b.setAttribute("aria-label", n + " estrela(s)");
      b.onclick = function () {
        nota = n;
        Array.prototype.forEach.call(boxEstrelas.children, function (el, idx) {
          el.classList.toggle("ativa", idx < n);
        });
      };
      boxEstrelas.appendChild(b);
    })(i);
  }

  $("fb-botao").onclick = function () { painel.classList.toggle("aberto"); };
  $("fb-fechar").onclick = function () { painel.classList.remove("aberto"); };

  function mostrar(texto, tipo) { msg.textContent = texto; msg.className = tipo || ""; }

  $("fb-enviar").onclick = function () {
    var texto = $("fb-texto").value.trim();
    var email = $("fb-email").value.trim();
    if (!texto) { mostrar("Escreva uma mensagem antes de enviar.", "erro"); return; }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) { mostrar("E-mail inválido.", "erro"); return; }

    var dados = {
      nota: nota || null,
      tipo: $("fb-tipo").value,
      mensagem: texto,
      email: email || undefined,
      _subject: "Novo feedback no site",
      pagina: location.href,
      data: new Date().toISOString(),
      navegador: navigator.userAgent
    };

    var btn = $("fb-enviar");
    btn.disabled = true; mostrar("Enviando...");

    function sucesso() {
      mostrar("Obrigado pelo feedback! 🙌", "ok");
      $("fb-texto").value = ""; $("fb-email").value = "";
      nota = 0; Array.prototype.forEach.call(boxEstrelas.children, function (el) { el.classList.remove("ativa"); });
      btn.disabled = false;
      setTimeout(function () { painel.classList.remove("aberto"); mostrar(""); }, 2000);
    }

    if (!ENDPOINT) {
      // Modo teste: guarda no navegador
      try {
        var lista = JSON.parse(localStorage.getItem("feedbacks") || "[]");
        lista.push(dados);
        localStorage.setItem("feedbacks", JSON.stringify(lista));
      } catch (e) {}
      console.log("Feedback (modo teste):", dados);
      sucesso();
      return;
    }

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(dados)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      sucesso();
    }).catch(function () {
      btn.disabled = false;
      mostrar("Não foi possível enviar. Tente de novo.", "erro");
    });
  };
})();