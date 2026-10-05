if (document.querySelector(".tool-grid")) {
const corpo = document.body;
const raiz = document.documentElement;
const avisoPainel = document.querySelector("#panel-status");
const guia = document.querySelector(".reading-guide");
let tamanhoFonte = 100;

function mostrarAviso(texto) {
  avisoPainel.textContent = texto;
}

function aumentarTexto() {
  if (tamanhoFonte < 150) {
    tamanhoFonte = tamanhoFonte + 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
  mostrarAviso("Tamanho do texto: " + tamanhoFonte + "%.");
}

function diminuirTexto() {
  if (tamanhoFonte > 90) {
    tamanhoFonte = tamanhoFonte - 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
  mostrarAviso("Tamanho do texto: " + tamanhoFonte + "%.");
}

function alternarAjuste(classe, botao, nome) {
  corpo.classList.toggle(classe);
  const ligado = corpo.classList.contains(classe);
  botao.setAttribute("aria-pressed", ligado);

  if (ligado) {
    mostrarAviso(nome + " ativado.");
  } else {
    mostrarAviso(nome + " desativado.");
  }
}

document.querySelector('[data-action="font-up"]').addEventListener("click", aumentarTexto);
document.querySelector('[data-action="font-down"]').addEventListener("click", diminuirTexto);

document.querySelector('[data-action="contrast"]').addEventListener("click", function () {
  alternarAjuste("high-contrast", this, "Alto contraste");
});

document.querySelector('[data-action="spacing"]').addEventListener("click", function () {
  alternarAjuste("spaced-text", this, "Espaçamento de linhas");
});

document.querySelector('[data-action="links"]').addEventListener("click", function () {
  alternarAjuste("highlight-links", this, "Destaque de links");
});

document.querySelector('[data-action="guide"]').addEventListener("click", function () {
  alternarAjuste("guide-on", this, "Guia de leitura");
});

document.querySelector('[data-action="cursor"]').addEventListener("click", function () {
  alternarAjuste("large-cursor", this, "Cursor ampliado");
});

document.querySelector('[data-action="comfort"]').addEventListener("click", function () {
  alternarAjuste("soft-background", this, "Fundo suave");
});

document.querySelector('[data-action="reset"]').addEventListener("click", function () {
  corpo.className = "";
  tamanhoFonte = 100;
  raiz.style.setProperty("--text-scale", 1);
  guia.style.top = "";

  const botoes = document.querySelectorAll(".tool-button[aria-pressed]");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].setAttribute("aria-pressed", "false");
  }

  mostrarAviso("A página voltou ao padrão.");
});

document.addEventListener("pointermove", function (evento) {
  if (corpo.classList.contains("guide-on")) {
    guia.style.top = (evento.clientY - 24) + "px";
  }
});

document.addEventListener("keydown", function (evento) {
  if (corpo.classList.contains("guide-on") && evento.key === "ArrowDown") {
    guia.style.top = (guia.offsetTop + 20) + "px";
  }

  if (corpo.classList.contains("guide-on") && evento.key === "ArrowUp") {
    guia.style.top = (guia.offsetTop - 20) + "px";
  }
});
}

const mensagemFormulario = document.querySelector("#form-message");

if (mensagemFormulario && window.location.search.includes("enviado=1")) {
  mensagemFormulario.textContent = "Mensagem salva com sucesso no banco de dados.";
  mensagemFormulario.className = "form-message success";
  mensagemFormulario.hidden = false;
}

if (mensagemFormulario && window.location.search.includes("erro=1")) {
  mensagemFormulario.textContent = "Não foi possível salvar. Confira o banco de dados e tente novamente.";
  mensagemFormulario.className = "form-message error";
  mensagemFormulario.hidden = false;
}
