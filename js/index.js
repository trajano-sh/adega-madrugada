// Mostra se a adega está aberta agora, usando o horário de São Paulo.
const ABRE = 12;
const FECHA = 2; // fecha na madrugada do dia seguinte

function atualizarStatus() {
  const hora = Number(
    new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date()).find((parte) => parte.type === "hour").value
  );

  // O horário atravessa a meia-noite, por isso é "ou" e não "e".
  const aberta = hora >= ABRE || hora < FECHA;
  const status = document.getElementById("status");

  status.textContent = aberta ? "Aberta agora, até as 2h" : "Fechada agora, abre às 12h";
  status.classList.toggle("aberta", aberta);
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

  document.querySelectorAll(".faixa, .bloco").forEach((secao) => {
    secao.classList.add("surgir");
    observador.observe(secao);
  });
}
