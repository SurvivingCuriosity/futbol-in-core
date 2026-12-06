import {
  EstadoPartida,
  EstadoPartidaGuardado,
} from "../enum/Partida/index.js";

type Instante = string | Date;
const ms = (d: Instante) => (d instanceof Date ? d : new Date(d)).getTime();

interface PartidaEstadoInput {
  estadoGuardado: EstadoPartidaGuardado;
  inicio: Instante;
  finAt: Instante;
  numParticipantes: number;
  plazasMax: number;
}

/**
 * Estado que se muestra al usuario. No depende de que la tarea programada haya
 * pasado: una partida cuya hora de fin ya llegó se considera finalizada.
 */
export const getEstadoPartida = (
  p: PartidaEstadoInput,
  now: Date = new Date()
): EstadoPartida => {
  if (p.estadoGuardado === EstadoPartidaGuardado.CANCELADA) {
    return EstadoPartida.CANCELADA;
  }
  if (
    p.estadoGuardado === EstadoPartidaGuardado.FINALIZADA ||
    now.getTime() >= ms(p.finAt)
  ) {
    return EstadoPartida.FINALIZADA;
  }
  if (now.getTime() >= ms(p.inicio)) return EstadoPartida.EN_CURSO;
  if (p.numParticipantes >= p.plazasMax) return EstadoPartida.COMPLETA;
  return EstadoPartida.ABIERTA;
};

interface PartidaApuntarseInput {
  estadoGuardado: EstadoPartidaGuardado;
  cierreAt: Instante;
  numParticipantes: number;
  plazasMax: number;
}

/**
 * Si todavía admite jugadores. Es independiente del estado mostrado: una
 * partida "en curso" recién empezada sigue admitiendo gente hasta `cierreAt`.
 */
export const puedeApuntarse = (
  p: PartidaApuntarseInput,
  now: Date = new Date()
): boolean =>
  p.estadoGuardado === EstadoPartidaGuardado.ACTIVA &&
  now.getTime() < ms(p.cierreAt) &&
  p.numParticipantes < p.plazasMax;

/** Ruta interna de una partida (la misma en la app y en las notificaciones) */
export const buildPartidaUrl = (partidaId: string, chat = false): string =>
  chat ? `/partida/${partidaId}/chat` : `/partida/${partidaId}`;
