/** Radios que puede elegir un usuario para su zona de juego */
export const RADIOS_ZONA_KM = [5, 15, 30, 50] as const;
export type RadioZonaKm = (typeof RADIOS_ZONA_KM)[number];
export const RADIO_ZONA_DEFAULT_KM: RadioZonaKm = 15;
export const RADIO_ZONA_MAX_KM: RadioZonaKm = 50;

export const NOTA_PARTIDA_MAX = 140;
export const MENSAJE_PARTIDA_MAX = 500;

/** Jugadores que busca el creador cuando la partida tiene plazas concretas */
export const PLAZAS_MIN = 1;
export const PLAZAS_MAX = 7;

/** Una partida programada debe empezar dentro de esta ventana */
export const PROGRAMADA_MIN_MINUTOS = 15;
export const PROGRAMADA_MAX_DIAS = 7;

export const TEXTO_REPORTE_MAX = 500;
