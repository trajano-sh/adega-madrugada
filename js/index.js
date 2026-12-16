import { instagram, telefone, links, whatsapp, endereco, semana, especiais } from "./config.js";
import { funcionamento, dias } from "./horarios.js";
import "./vitrine.js";

for (const link of document.querySelectorAll("[data-link]")) {
  const tipo = link.dataset.link;
  link.href = tipo === "zap" ? whatsapp() : links[tipo];
  if (tipo === "instagram") link.append("@" + instagram);
}
document.querySelector(".local-resumo").textContent = endereco.rua + " – " + endereco.bairro;
for (const campo of document.querySelectorAll(".telefone")) {
  campo.textContent = telefone.replace(/^55(..)(.....)(....)$/, "($1) $2-$3");
}
document.querySelector("iframe").src = links.mapa;
document.querySelector("address").innerText = endereco.rua + "\n" + endereco.bairro + ", " + endereco.cidade + "/" + endereco.uf;

function atualizar() {
  const { status, tabela } = funcionamento();
  for (const el of document.querySelectorAll(".status")) {
    if (el.textContent !== status) el.textContent = status;
  }
  document.querySelector("#horarios dl").innerHTML = tabela.map(t =>
    `<div><dt>${dias[t.dia]}</dt><dd>${t.texto}</dd></div>`).join("");
}
atualizar();
setInterval(atualizar, 10000);
document.addEventListener("visibilitychange", atualizar);

const siglas = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const hhmm = h => String(h % 24).padStart(2, "0") + ":00";
const schema = document.createElement("script");
schema.type = "application/ld+json";
schema.textContent = JSON.stringify({
  "@context": "https://schema.org", "@type": "LiquorStore",
  name: "Adega da Madrugada", foundingDate: "2017", telephone: "+" + telefone,
  sameAs: [links.instagram], image: document.querySelector(".fachada").src,
  address: { "@type": "PostalAddress", streetAddress: endereco.rua + " – " + endereco.bairro,
    addressLocality: endereco.cidade, addressRegion: endereco.uf, addressCountry: "BR" },
  openingHours: semana.flatMap((h,i) => h ? [siglas[i] + " " + h.map(hhmm).join("-")] : []),
  specialOpeningHoursSpecification: especiais.map(e => ({
    "@type": "OpeningHoursSpecification", validFrom: e.inicio, validThrough: e.fim,
    dayOfWeek: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.dia],
    opens: hhmm(e.horario[0]), closes: hhmm(e.horario[1])
  }))
});
document.head.append(schema);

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
  if (evento.key === "Escape" && menu.classList.contains("aberto")) {
    alternarMenu(false);
    botaoMenu.focus();
  }
});
