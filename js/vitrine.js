import { whatsapp } from "./config.js";

const fotos = [...document.querySelectorAll(".grade article")];
const filtros = document.querySelector(".filtros");
const dialogo = document.querySelector("dialog");

function filtrar(botao) {
  const categoria = botao.textContent.trim();
  for (const filtro of filtros.children) filtro.setAttribute("aria-pressed", filtro === botao);
  for (const item of fotos) item.hidden = categoria !== "Todos" && item.dataset.tipo !== categoria;
  const visiveis = fotos.filter(item => !item.hidden);
  visiveis.forEach((item, i) => item.hidden = i >= 8);
  const mais = document.querySelector("#mais");
  mais.hidden = visiveis.length <= 8;
  mais.onclick = () => {
    visiveis.forEach(item => item.hidden = false);
    visiveis[8].querySelector("button, a").focus({preventScroll: true});
    mais.hidden = true;
  };
}
for (const botao of filtros.children) botao.onclick = () => filtrar(botao);
filtrar(filtros.firstElementChild);

for (const item of fotos) {
  const nome = item.querySelector("h3").textContent;
  const link = item.querySelector("a");
  if (link) {
    link.href = whatsapp("Olá! Quais opções de " + nome + " estão disponíveis na adega?");
    link.setAttribute("aria-label", "Perguntar no WhatsApp sobre " + nome);
  }
  const foto = item.querySelector("img");
  if (!foto) continue;
  item.querySelector("button").onclick = () => {
    const ampliada = foto.cloneNode();
    ampliada.loading = "eager";
    dialogo.querySelector("figure").replaceChildren(ampliada);
    dialogo.querySelector("p").textContent = foto.alt;
    dialogo.showModal();
  };
}
dialogo.onclick = () => dialogo.close();
