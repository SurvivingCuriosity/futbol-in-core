import { describe, expect, it } from "vitest";
import { OrigenZona, TipoInicioPartida } from "../src/enum/index.js";
import {
  crearPartidaSchema,
  feedPartidasQuerySchema,
  mensajesQuerySchema,
  mongoId,
  setZonaSchema,
} from "../src/schemas/index.js";

const SPOT_ID = "64b7f0c2a1b2c3d4e5f60718";

describe("crearPartidaSchema", () => {
  const valida = {
    spotId: SPOT_ID,
    cuando: { tipo: TipoInicioPartida.AHORA },
    plazas: 2,
  };

  it("acepta una partida inmediata con plazas concretas", () => {
    expect(crearPartidaSchema.safeParse(valida).success).toBe(true);
  });

  it("acepta una partida abierta (plazas null)", () => {
    expect(crearPartidaSchema.safeParse({ ...valida, plazas: null }).success).toBe(true);
  });

  it("exige indicar plazas o null de forma explícita", () => {
    const { plazas: _omit, ...sinPlazas } = valida;
    expect(crearPartidaSchema.safeParse(sinPlazas).success).toBe(false);
  });

  it("rechaza plazas fuera de rango o decimales", () => {
    for (const plazas of [0, 8, 1.5]) {
      expect(crearPartidaSchema.safeParse({ ...valida, plazas }).success).toBe(false);
    }
  });

  it("una programada necesita fecha con zona horaria", () => {
    const programada = (inicio?: string) =>
      crearPartidaSchema.safeParse({
        ...valida,
        cuando: { tipo: TipoInicioPartida.PROGRAMADA, inicio },
      }).success;

    expect(programada("2026-12-10T19:30:00+01:00")).toBe(true);
    expect(programada("2026-12-10T18:30:00Z")).toBe(true);
    expect(programada("2026-12-10T19:30:00")).toBe(false);
    expect(programada(undefined)).toBe(false);
  });

  it("recorta la nota y rechaza más de 140 caracteres", () => {
    const ok = crearPartidaSchema.parse({ ...valida, nota: "  traed monedas  " });
    expect(ok.nota).toBe("traed monedas");
    expect(
      crearPartidaSchema.safeParse({ ...valida, nota: "x".repeat(141) }).success
    ).toBe(false);
  });

  it("no admite la posición vacía como posición buscada", () => {
    expect(
      crearPartidaSchema.safeParse({ ...valida, posicionBuscada: "" }).success
    ).toBe(false);
    expect(
      crearPartidaSchema.safeParse({ ...valida, posicionBuscada: "Portero" }).success
    ).toBe(true);
  });
});

describe("feedPartidasQuerySchema", () => {
  it("convierte los números de la query string", () => {
    const q = feedPartidasQuerySchema.parse({
      ambito: "punto",
      lat: "40.97",
      lng: "-5.66",
      radioKm: "15",
    });
    expect(q).toMatchObject({ lat: 40.97, lng: -5.66, radioKm: 15 });
  });

  it("solo admite los radios permitidos", () => {
    expect(
      feedPartidasQuerySchema.safeParse({
        ambito: "punto",
        lat: "40",
        lng: "-5",
        radioKm: "20",
      }).success
    ).toBe(false);
  });

  it("por defecto 'mias' devuelve las activas", () => {
    expect(feedPartidasQuerySchema.parse({ ambito: "mias" })).toMatchObject({
      estado: "activas",
    });
  });

  it("rechaza un ámbito desconocido", () => {
    expect(feedPartidasQuerySchema.safeParse({ ambito: "todas" }).success).toBe(false);
  });
});

describe("setZonaSchema", () => {
  it("por ubicación necesita coordenadas válidas", () => {
    const zona = (lat: number) =>
      setZonaSchema.safeParse({
        origen: OrigenZona.UBICACION,
        lat,
        lng: -5.66,
        radioKm: 15,
      }).success;
    expect(zona(40.97)).toBe(true);
    expect(zona(120)).toBe(false);
  });

  it("por municipio necesita el nombre", () => {
    expect(
      setZonaSchema.safeParse({
        origen: OrigenZona.MUNICIPIO,
        municipio: "Salamanca, Salamanca",
        radioKm: 30,
      }).success
    ).toBe(true);
    expect(
      setZonaSchema.safeParse({ origen: OrigenZona.MUNICIPIO, municipio: " ", radioKm: 30 })
        .success
    ).toBe(false);
  });
});

describe("mensajesQuerySchema", () => {
  it("aplica el límite por defecto", () => {
    expect(mensajesQuerySchema.parse({}).limit).toBe(30);
  });

  it("no admite before y after a la vez", () => {
    expect(
      mensajesQuerySchema.safeParse({ before: SPOT_ID, after: SPOT_ID }).success
    ).toBe(false);
  });
});

describe("mongoId", () => {
  it("sigue disponible desde el índice de schemas", () => {
    expect(mongoId.safeParse(SPOT_ID).success).toBe(true);
    expect(mongoId.safeParse("no-es-un-id").success).toBe(false);
  });
});
