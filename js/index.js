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
