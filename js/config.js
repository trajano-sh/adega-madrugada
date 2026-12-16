export const telefone = "5511958569462";
export const instagram = "adegadamadrugada_";
export const endereco = {
  rua: "Avenida Alziro Zarur, 1239",
  bairro: "Parque Savoy City",
  cidade: "São Paulo",
  uf: "SP"
};
const destino = encodeURIComponent(Object.values(endereco).join(", "));
export const links = {
  instagram: "https://www.instagram.com/" + instagram + "/",
  rota: "https://www.google.com/maps/dir/?api=1&destination=" + destino,
  mapa: "https://maps.google.com/maps?z=16&output=embed&q=" + destino,
  avaliacoes: "https://www.google.com/maps/search/?api=1&query=Adega+da+Madrugada+" + destino
};
export function whatsapp(mensagem = "Olá, Adega da Madrugada! Gostaria de saber quais bebidas estão disponíveis.") {
  return "https://wa.me/" + telefone + "?text=" + encodeURIComponent(mensagem);
}

// Domingo a sábado. 24 = meia-noite, 26 = 2h do dia seguinte.
export const semana = [[12,22], null, [12,21], [12,24], [12,24], [12,26], [12,26]];
// Datas locais inclusivas. Para remover a exceção, use [].
export const especiais = [
  { inicio: "2026-12-01", fim: "2026-12-31", dia: 1, horario: [12,21] }
];
