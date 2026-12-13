import type { TipoNotificacion } from "../../enum/Notificaciones/index.js";

/** Campo `data` de cada notificación push */
export interface PushData {
  /** Versión del contrato, por si cambia en el futuro */
  v: 1;
  tipo: TipoNotificacion;
  /** Solo en los avisos de partidas y de su chat */
  partidaId?: string;
  /** Solo en los avisos de torneos */
  torneoId?: string;
  /** Partido del torneo al que se refiere el aviso */
  partidoId?: string;
  /** Solo en las invitaciones a un equipo */
  equipoId?: string;
  /** Ruta de la app a abrir al tocar la notificación, p. ej. "/partida/abc" o "/torneo/abc?partido=m1" */
  url: string;
}
