import test from "node:test";
import assert from "node:assert/strict";
import { funcionamento } from "../js/horarios.js";

for (const [local, esperado] of [
  ["2026-11-30T12:00", "Fechado – abre amanhã às 12h"],
  ["2026-12-07T11:59", "Fechado – abre às 12h"],
  ["2026-12-07T12:00", "Aberto agora · até 21h"],
  ["2026-12-14T20:59", "Aberto agora · até 21h"],
  ["2026-12-21T21:00", "Fechado – abre amanhã às 12h"],
  ["2026-12-28T15:00", "Aberto agora · até 21h"],
  ["2026-12-17T00:00", "Fechado – abre às 12h"],
  ["2026-12-18T23:59", "Aberto agora · até 02h"],
  ["2026-12-19T01:59", "Aberto agora · até 02h"],
  ["2026-12-19T02:00", "Fechado – abre às 12h"],
  ["2026-12-20T00:00", "Aberto agora · até 02h"],
  ["2026-12-20T02:00", "Fechado – abre às 12h"],
  ["2026-12-20T22:00", "Fechado – abre amanhã às 12h"],
  ["2027-01-03T22:00", "Fechado – abre terça às 12h"],
  ["2027-01-04T12:00", "Fechado – abre amanhã às 12h"]
]) {
  test(local, () => {
    assert.equal(funcionamento(new Date(local + ":00-03:00")).status, esperado);
  });
}
