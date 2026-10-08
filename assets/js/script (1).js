function injetarPainelAcessibilidade() {
  if (document.getElementById("accessibility-panel")) return; // Evita duplicar se já existir

  const htmlPainel = `
    <div class="modal-acessibilidade" id="accessibility-panel" hidden aria-hidden="true">
      <div class="painel-acessibilidade" role="dialog" aria-modal="true" aria-labelledby="painel-acessibilidade-titulo">
        <div class="cabecalho-modal">
          <div>
            <p class="rotulo-secao">PAINEL DE ACESSIBILIDADE</p>
            <h2 id="painel-acessibilidade-titulo">Ajuste sua leitura</h2>
          </div>
          <button class="fechar-modal" type="button" aria-label="Fechar painel">✕</button>
        </div>

        <button class="botao-reset" type="button" data-action="reset">Restaurar padrão</button>

        <div class="grade-ferramentas" aria-label="Recursos de acessibilidade">
          <button class="botao-ferramenta" type="button" data-action="font-up" aria-label="Aumentar tamanho do texto">
            <span class="icone-ferramenta" aria-hidden="true">A+</span>
            <span>Aumentar texto</span>
            <small>Mais espaço para ler</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="font-down" aria-label="Diminuir tamanho do texto">
            <span class="icone-ferramenta" aria-hidden="true">A−</span>
            <span>Diminuir texto</span>
            <small>Reduzir a ampliação</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="contrast" aria-pressed="false">
            <span class="icone-ferramenta" aria-hidden="true">◐</span>
            <span>Alto contraste</span>
            <small>Separar texto e fundo</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="spacing" aria-pressed="false">
            <span class="icone-ferramenta" aria-hidden="true">↕</span>
            <span>Espaçar linhas</span>
            <small>Dar respiro ao texto</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="guide" aria-pressed="false">
            <span class="icone-ferramenta" aria-hidden="true">━</span>
            <span>Guia de leitura</span>
            <small>Acompanhar uma linha</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="cursor" aria-pressed="false">
            <span class="icone-ferramenta" aria-hidden="true">➤</span>
            <span>Cursor ampliado</span>
            <small>Localizar o ponteiro</small>
          </button>

          <button class="botao-ferramenta" type="button" data-action="read" aria-pressed="false">
            <span class="icone-ferramenta" aria-hidden="true">◉</span>
            <span>Ler página</span>
            <small>Ouvir em português</small>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", htmlPainel);
}

// Injeta o HTML do painel na página antes de selecionar os elementos
injetarPainelAcessibilidade();

// 2. O restante do seu código do js.txt continua igual:
const corpo = document.body;
const raiz = document.documentElement;
const modal = document.getElementById("accessibility-panel");
const botoesAbertura = document.querySelectorAll(".abrir-painel");
const botaoFechar = document.querySelector(".fechar-modal");
let tamanhoFonte = 100;
let ultimoBotaoAtivador = null;
let leituraAtiva = false;

const guia = (() => {
  const existente = document.querySelector(".guia-leitura");
  if (existente) return existente;

  const el = document.createElement("div");
  el.className = "guia-leitura";
  el.setAttribute("aria-hidden", "true");
  document.body.insertBefore(el, document.body.firstChild);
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
  if (tamanhoFonte < 150) {
    tamanhoFonte += 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
}

function diminuirTexto() {
  if (tamanhoFonte > 90) {
    tamanhoFonte -= 10;
    raiz.style.setProperty("--text-scale", tamanhoFonte / 100);
  }
}

function alternarAjuste(classe, botao) {
  corpo.classList.toggle(classe);
  botao.setAttribute("aria-pressed", String(corpo.classList.contains(classe)));
}

function obterVozPortuguesa() {
  const voces = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  return voces.find((voz) => voz.lang && (voz.lang.toLowerCase().startsWith("pt") || voz.lang.toLowerCase().startsWith("pt-"))) || null;
}

function alternarLeitura(botao) {
  if (!("speechSynthesis" in window)) return;

  const conteudo = document.querySelector("#conteudo") || document.body;
  const texto = conteudo.innerText.trim();
  if (!texto) return;

  if (leituraAtiva) {
    window.speechSynthesis.cancel();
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

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(leituraUtterance);
  leituraAtiva = true;
  botao.setAttribute("aria-pressed", "true");
}

botoesAbertura.forEach((botao) => botao.addEventListener("click", abrirPainel));
if (botaoFechar) botaoFechar.addEventListener("click", fecharPainel);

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
    contrast: () => alternarAjuste("alto-contraste", botao),
    spacing: () => alternarAjuste("texto-espacado", botao),
    guide: () => alternarAjuste("guia-ativo", botao),
    cursor: () => alternarAjuste("cursor-grande", botao),
    read: () => alternarLeitura(botao),
    reset: () => {
      corpo.className = "";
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
