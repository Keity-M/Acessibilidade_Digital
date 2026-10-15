const paginaPainel = "acess.html";
const janelaDestino = (window.opener && !window.opener.closed) ? window.opener : window;
const documentoDestino = janelaDestino.document;
const corpo = documentoDestino.body;
const raiz = documentoDestino.documentElement;

function abrirPainelEmNovaPagina() {
  const urlPainel = new URL(paginaPainel, window.location.href);
  const popup = window.open(urlPainel.toString(), "PainelAcessibilidade", "width=420,height=720");
  if (popup) popup.focus();
}

const modal = document.getElementById("accessibility-panel");
const botoesAbertura = document.querySelectorAll(".abrir-painel");
const botaoFechar = document.querySelector(".fechar-modal");
let tamanhoFonte = 100;
let ultimoBotaoAtivador = null;
let leituraAtiva = false;
let tamanhoGrande = false;

const guia = (() => {
  const existente = documentoDestino.querySelector(".guia-leitura");
  if (existente) return existente;

  const el = documentoDestino.createElement("div");
  el.className = "guia-leitura";
  el.setAttribute("aria-hidden", "true");
  documentoDestino.body.insertBefore(el, documentoDestino.body.firstChild);
  return el;
})();

function abrirPainel() {
  if (!modal) return;

  ultimoBotaoAtivador = document.activeElement;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  corpo.classList.add("modal-aberto");

  const primeiroBotao = modal.querySelector(".fechar-modal");
  if (primeiroBotao) primeiroBotao.focus();
}

function fecharPainel() {
  if (!modal) return;

  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  corpo.classList.remove("modal-aberto");

  if (ultimoBotaoAtivador) ultimoBotaoAtivador.focus();
}

function aumentarTexto() {
  corpo.classList.add("texto-grande");
  tamanhoGrande = true;

  if (tamanhoFonte < 150) {
    tamanhoFonte += 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
}

function diminuirTexto() {
  tamanhoGrande = false;
  corpo.classList.remove("texto-grande");

  if (tamanhoFonte > 90) {
    tamanhoFonte -= 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
}

function altoContraste(botao) {
  const ativado = corpo.classList.toggle("alto-contraste");

  if (document.body && document.body !== corpo) {
    document.body.classList.toggle("alto-contraste", ativado);
  }

  if (botao) botao.setAttribute("aria-pressed", String(ativado));
}

function alternarAjuste(classe, botao) {
  const ativado = corpo.classList.toggle(classe);

  if (document.body && document.body !== corpo) {
    document.body.classList.toggle(classe, ativado);
  }

  botao.setAttribute("aria-pressed", String(ativado));
}

function obterVozPortuguesa() {
  const synth = janelaDestino.speechSynthesis;
  const voces = synth ? synth.getVoices() : [];
  return voces.find((voz) => voz.lang && (voz.lang.toLowerCase().startsWith("pt") || voz.lang.toLowerCase().startsWith("pt-"))) || null;
}

function alternarLeitura(botao) {
  const synth = janelaDestino.speechSynthesis;
  if (!("speechSynthesis" in janelaDestino)) return;

  const documentoLeitura = janelaDestino.document;
  const conteudo = documentoLeitura.querySelector("#conteudo") || documentoLeitura.body;
  const texto = conteudo.innerText.trim();
  if (!texto) return;

  if (leituraAtiva) {
    synth.cancel();
    leituraAtiva = false;
    botao.setAttribute("aria-pressed", "false");
    return;
  }

  const leituraUtterance = new SpeechSynthesisUtterance(texto);
  leituraUtterance.lang = "pt-BR";
  leituraUtterance.rate = 1;
  leituraUtterance.pitch = 1;

  const voz = obterVozPortuguesa();
  if (voz) leituraUtterance.voice = voz;

  synth.cancel();
  synth.speak(leituraUtterance);
  leituraAtiva = true;
  botao.setAttribute("aria-pressed", "true");
}

botoesAbertura.forEach((botao) => {
  botao.addEventListener("click", () => {
    const urlAtual = window.location.pathname.toLowerCase();
    const estaNaPaginaPainel = urlAtual.endsWith("/acess.html") || urlAtual.endsWith("acess.html");

    if (estaNaPaginaPainel) {
      abrirPainel();
      return;
    }

    abrirPainelEmNovaPagina();
  });
});
if (botaoFechar) {
  botaoFechar.addEventListener("click", () => {
    if (window.opener && !window.opener.closed) {
      window.close();
      return;
    }
    fecharPainel();
  });
}

if (modal) {
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) fecharPainel();
  });
}

document.addEventListener("keydown", (evento) => {
  if (modal && !modal.hidden && evento.key === "Escape") fecharPainel();

  if (corpo.classList.contains("guia-ativo") && guia) {
    if (evento.key === "ArrowDown") guia.style.top = (guia.offsetTop + 20) + "px";
    if (evento.key === "ArrowUp") guia.style.top = (guia.offsetTop - 20) + "px";
  }
});

document.querySelectorAll("[data-action]").forEach((botao) => {
  const acao = botao.dataset.action;
  const mapaAcoes = {
    "font-up": () => aumentarTexto(),
    "font-down": () => diminuirTexto(),
    contrast: () => altoContraste(botao),
    spacing: () => alternarAjuste("texto-espacado", botao),
    "highlight-links": () => alternarAjuste("links-destacados", botao),
    guide: () => alternarAjuste("guia-ativo", botao),
    cursor: () => alternarAjuste("cursor-grande", botao),
    read: () => alternarLeitura(botao),
    reset: () => {
      corpo.classList.remove("alto-contraste", "texto-espacado", "links-destacados", "guia-ativo", "cursor-grande");
      document.body.classList.remove("alto-contraste", "texto-espacado", "links-destacados", "guia-ativo", "cursor-grande");
      tamanhoFonte = 100;
      raiz.style.setProperty("--text-scale", 1);
      if (guia) guia.style.top = "";

      document.querySelectorAll(".botao-ferramenta[aria-pressed]").forEach((item) => item.setAttribute("aria-pressed", "false"));
    }
  };

  if (mapaAcoes[acao]) botao.addEventListener("click", mapaAcoes[acao]);
});

document.addEventListener("pointermove", (evento) => {
  if (corpo.classList.contains("guia-ativo") && guia) {
    guia.style.top = (evento.clientY - 24) + "px";
  }
});

const mensagemFormulario = document.querySelector("#form-message");
if (mensagemFormulario && window.location.search.includes("enviado=1")) {
  mensagemFormulario.textContent = "Mensagem enviada com sucesso.";
  mensagemFormulario.className = "mensagem-formulario success";
  mensagemFormulario.hidden = false;
}

if (mensagemFormulario && window.location.search.includes("erro=1")) {
  mensagemFormulario.textContent = "Não foi possível enviar. Tente novamente.";
  mensagemFormulario.className = "mensagem-formulario error";
  mensagemFormulario.hidden = false;
}
