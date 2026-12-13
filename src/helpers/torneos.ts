/** Ruta interna de un torneo; con `partidoId` abre ese partido (la misma en la app y en las notificaciones) */
export const buildTorneoUrl = (torneoId: string, partidoId?: string): string =>
  partidoId ? `/torneo/${torneoId}?partido=${partidoId}` : `/torneo/${torneoId}`;

/** Ruta interna de "mis equipos", donde se aceptan las invitaciones */
export const buildEquiposUrl = (): string => "/equipos";
