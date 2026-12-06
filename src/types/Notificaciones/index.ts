import type { TipoNotificacion } from "../../enum/Notificaciones/index.js";

/** Campo `data` de cada notificación push */
export interface PushData {
  /** Versión del contrato, por si cambia en el futuro */
  v: 1;
  tipo: TipoNotificacion;
  partidaId: string;
  /** Ruta de la app a abrir al tocar la notificación, p. ej. "/partida/abc" */
  url: string;
}
