import { semana, especiais } from "./config.js";

export const dias = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const relogio = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo", hourCycle: "h23",
  year: "numeric", month: "numeric", day: "numeric", hour: "numeric"
});
const hora = valor => String(valor % 24).padStart(2, "0") + "h";

export function funcionamento(agora = new Date()) {
  const partes = Object.fromEntries(relogio.formatToParts(agora).map(p => [p.type, Number(p.value)]));
  // UTC serve apenas para somar dias no calendário local de São Paulo.
  function turno(delta) {
    const data = new Date(Date.UTC(partes.year, partes.month - 1, partes.day + delta));
    const dia = data.getUTCDay();
    const iso = data.toISOString().slice(0, 10);
    const especial = especiais.find(e => e.dia === dia && e.inicio <= iso && iso <= e.fim);
    const intervalo = especial ? especial.horario : semana[dia];
    const [abre, fecha] = intervalo ?? [Infinity, -Infinity];
    return { dia, abre, fecha, texto: intervalo ? hora(abre) + " às " + hora(fecha) : "Fechado" };
  }
  const hoje = turno(0);
  const ontem = turno(-1);
  const tabela = Array.from({length: 7}, (_, i) => turno(i - (hoje.dia + 6) % 7));
  const ativo = partes.hour + 24 < ontem.fecha ? ontem :
    partes.hour >= hoje.abre && partes.hour < hoje.fecha ? hoje : null;
  if (ativo) return { tabela, status: "Aberto agora · até " + hora(ativo.fecha) };

  for (let i = 0; i <= 7; i++) {
    const proximo = turno(i);
    if (isFinite(proximo.abre) && (i || partes.hour < proximo.abre)) {
      const quando = i === 0 ? "" : i === 1 ? " amanhã" : " " + dias[proximo.dia].toLowerCase();
      return { tabela, status: "Fechado – abre" + quando + " às " + hora(proximo.abre) };
    }
  }
  return { tabela, status: "Fechado" };
}
