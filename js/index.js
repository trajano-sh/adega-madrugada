// Mostra se a adega está aberta agora, usando o horário de São Paulo.
// Um item por dia, começando no domingo: [abre, fecha]. null = não abre.
// Fechar depois da meia-noite passa de 24: 26 significa 2h do dia seguinte.
const HORARIOS = [
  [12, 22], // domingo
  [12, 21], // segunda (fim de ano)
  [12, 21], // terça
  [12, 24], // quarta
  [12, 24], // quinta
  [12, 26], // sexta
  [12, 26], // sábado
];
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

function agoraEmSaoPaulo() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const valor = (tipo) => partes.find((parte) => parte.type === tipo).value;

  return {
    dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday")),
    hora: Number(valor("hour")),
  };
}

function formatarHora(hora) {
  return hora === 24 ? "00h" : `${hora % 24}h`;
}

// Devolve a hora de fechar se estiver aberta, ou null se estiver fechada.
function fechamentoAtual({ dia, hora }) {
  const hoje = HORARIOS[dia];
  if (hoje && hora >= hoje[0] && hora < hoje[1]) return hoje[1];

  // De madrugada, ainda pode valer o turno que começou ontem.
  const ontem = HORARIOS[(dia + 6) % 7];
  if (ontem && hora + 24 < ontem[1]) return ontem[1];

  return null;
}

function proximaAbertura({ dia, hora }) {
  const hoje = HORARIOS[dia];
  if (hoje && hora < hoje[0]) return `hoje às ${hoje[0]}h`;

  let avanco = 1;
  while (!HORARIOS[(dia + avanco) % 7]) avanco++;
  const proximo = (dia + avanco) % 7;
  const quando = avanco === 1 ? "amanhã" : DIAS[proximo];
  return `${quando} às ${HORARIOS[proximo][0]}h`;
}

function atualizarStatus() {
  const agora = agoraEmSaoPaulo();
  const fecha = fechamentoAtual(agora);
  const status = document.getElementById("status");

  status.textContent = fecha
    ? `Aberta agora, até as ${formatarHora(fecha)}`
    : `Fechada agora, abre ${proximaAbertura(agora)}`;
  status.classList.toggle("aberta", fecha !== null);
}

atualizarStatus();
setInterval(atualizarStatus, 60000);

// Fotos que ampliam: o <dialog> já fecha sozinho com a tecla Esc.
const ampliada = document.getElementById("ampliada");
const fotoAmpliada = document.getElementById("ampliada-foto");
const legenda = document.getElementById("ampliada-legenda");

function ampliar(foto) {
  fotoAmpliada.src = foto.src;
  fotoAmpliada.alt = foto.alt;
  legenda.textContent = foto.alt;
  ampliada.showModal();
}

document.querySelectorAll(".kit img, .galeria img").forEach((foto) => {
  foto.dataset.ampliar = "";
  foto.tabIndex = 0;
  foto.setAttribute("role", "button");
  foto.addEventListener("click", () => ampliar(foto));
  foto.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      ampliar(foto);
    }
  });
});

// Toque em qualquer lugar da tela ampliada para fechar.
ampliada.addEventListener("click", () => ampliada.close());

// Animação suave: cada seção aparece quando entra na tela.
// Sem JavaScript, ou com "reduzir movimento" ligado, tudo já fica visível.
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduzirMovimento && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: "0px 0px -80px 0px" });

  document.querySelectorAll(".bloco").forEach((secao) => {
    secao.classList.add("surgir");
    observador.observe(secao);
  });
}

// Menu hambúrguer: abre e fecha a lista de links no celular.
const topo = document.querySelector(".topo");
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

topo.classList.add("com-menu");
botaoMenu.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
// Fecha ao escolher uma seção ou apertar Esc.
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => alternarMenu(false)));
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") alternarMenu(false);
});

// Marca que o JavaScript está ativo (mostra os botões do carrossel).
document.documentElement.classList.add("js");

// Carrossel de fotos: os botões rolam 80% da largura visível.
const carrossel = document.querySelector(".carrossel");
document.querySelectorAll(".carrossel-botoes button").forEach((botao) => {
  botao.addEventListener("click", () => {
    carrossel.scrollBy({ left: Number(botao.dataset.passo) * carrossel.clientWidth * 0.8, behavior: "smooth" });
  });
});

// Brilho que segue o mouse nos cards.
document.querySelectorAll(".produtos li, .kit, .info > div").forEach((card) => {
  card.classList.add("glow");
  card.addEventListener("pointermove", (evento) => {
    const caixa = card.getBoundingClientRect();
    card.style.setProperty("--x", `${evento.clientX - caixa.left}px`);
    card.style.setProperty("--y", `${evento.clientY - caixa.top}px`);
  });
});

// Atraso em escada: os itens de cada seção aparecem um depois do outro.
document.querySelectorAll(".bloco").forEach((secao) => {
  secao.querySelectorAll(".produtos li, .galeria figure, .kit").forEach((item, indice) => {
    item.style.setProperty("--i", indice % 6);
  });
});

// A fachada se move devagar enquanto a página rola.
const fotoHero = document.querySelector(".hero-foto");
if (!reduzirMovimento && fotoHero) {
  let aguardando = false;
  window.addEventListener("scroll", () => {
    if (aguardando) return;
    aguardando = true;
    requestAnimationFrame(() => {
      fotoHero.style.setProperty("--par", `${Math.min(window.scrollY, 700) * 0.08}px`);
      aguardando = false;
    });
  }, { passive: true });
}
