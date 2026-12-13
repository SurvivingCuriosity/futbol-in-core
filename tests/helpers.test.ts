import { describe, expect, it } from "vitest";
import { EstadoPartida, EstadoPartidaGuardado } from "../src/enum/index.js";
import {
  buildEquiposUrl,
  buildPartidaUrl,
  buildTorneoUrl,
  getEstadoPartida,
  haversineKm,
  puedeApuntarse,
} from "../src/helpers/index.js";

const INICIO = new Date("2026-12-10T18:00:00Z");
const base = {
  estadoGuardado: EstadoPartidaGuardado.ACTIVA,
  inicio: INICIO.toISOString(),
  cierreAt: new Date(INICIO.getTime() + 30 * 60_000).toISOString(),
  finAt: new Date(INICIO.getTime() + 180 * 60_000).toISOString(),
  numParticipantes: 2,
  plazasMax: 4,
};
const minutos = (n: number) => new Date(INICIO.getTime() + n * 60_000);

describe("getEstadoPartida", () => {
  it("abierta antes del inicio con plazas libres", () => {
    expect(getEstadoPartida(base, minutos(-60))).toBe(EstadoPartida.ABIERTA);
  });

  it("completa antes del inicio sin plazas libres", () => {
    expect(
      getEstadoPartida({ ...base, numParticipantes: 4 }, minutos(-60))
    ).toBe(EstadoPartida.COMPLETA);
  });

  it("en curso desde el instante de inicio, aunque esté llena", () => {
    expect(getEstadoPartida(base, minutos(0))).toBe(EstadoPartida.EN_CURSO);
    expect(
      getEstadoPartida({ ...base, numParticipantes: 4 }, minutos(10))
    ).toBe(EstadoPartida.EN_CURSO);
  });

  it("finalizada al llegar la hora de fin aunque siga guardada como activa", () => {
    expect(getEstadoPartida(base, minutos(180))).toBe(EstadoPartida.FINALIZADA);
  });

  it("finalizada si así está guardada, sea la hora que sea", () => {
    expect(
      getEstadoPartida(
        { ...base, estadoGuardado: EstadoPartidaGuardado.FINALIZADA },
        minutos(-60)
      )
    ).toBe(EstadoPartida.FINALIZADA);
  });

  it("cancelada tiene prioridad sobre todo lo demás", () => {
    expect(
      getEstadoPartida(
        { ...base, estadoGuardado: EstadoPartidaGuardado.CANCELADA },
        minutos(500)
      )
    ).toBe(EstadoPartida.CANCELADA);
  });

  it("acepta fechas como Date o como texto ISO", () => {
    expect(
      getEstadoPartida({ ...base, inicio: INICIO, finAt: minutos(180) }, minutos(5))
    ).toBe(EstadoPartida.EN_CURSO);
  });
});

describe("puedeApuntarse", () => {
  it("sí mientras esté activa, con plazas y antes del cierre (incluso ya empezada)", () => {
    expect(puedeApuntarse(base, minutos(-60))).toBe(true);
    expect(puedeApuntarse(base, minutos(29))).toBe(true);
  });

  it("no a partir del cierre", () => {
    expect(puedeApuntarse(base, minutos(30))).toBe(false);
  });

  it("no si está llena", () => {
    expect(puedeApuntarse({ ...base, numParticipantes: 4 }, minutos(-60))).toBe(false);
  });

  it("no si está cancelada o finalizada", () => {
    for (const estadoGuardado of [
      EstadoPartidaGuardado.CANCELADA,
      EstadoPartidaGuardado.FINALIZADA,
    ]) {
      expect(puedeApuntarse({ ...base, estadoGuardado }, minutos(-60))).toBe(false);
    }
  });
});

describe("haversineKm", () => {
  it("da 0 para el mismo punto", () => {
    expect(haversineKm({ lat: 40, lng: -3 }, { lat: 40, lng: -3 })).toBe(0);
  });

  it("Madrid–Salamanca son unos 176 km en línea recta", () => {
    const madrid = { lat: 40.4168, lng: -3.7038 };
    const salamanca = { lat: 40.9701, lng: -5.6635 };
    expect(haversineKm(madrid, salamanca)).toBeGreaterThan(170);
    expect(haversineKm(madrid, salamanca)).toBeLessThan(182);
  });
});

describe("buildPartidaUrl", () => {
  it("construye la ruta de detalle y la de chat", () => {
    expect(buildPartidaUrl("abc")).toBe("/partida/abc");
    expect(buildPartidaUrl("abc", true)).toBe("/partida/abc/chat");
  });
});

describe("buildTorneoUrl", () => {
  it("construye la ruta del torneo y, si se indica, la que abre un partido", () => {
    expect(buildTorneoUrl("abc")).toBe("/torneo/abc");
    expect(buildTorneoUrl("abc", "m1")).toBe("/torneo/abc?partido=m1");
  });
});

describe("buildEquiposUrl", () => {
  it("lleva a mis equipos, donde se aceptan las invitaciones", () => {
    expect(buildEquiposUrl()).toBe("/equipos");
  });
});
