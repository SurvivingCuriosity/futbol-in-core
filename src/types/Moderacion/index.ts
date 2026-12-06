import type {
  EstadoReporte,
  MotivoReporte,
  TipoObjetivoReporte,
} from "../../enum/Moderacion/index.js";

export interface ReporteDTO {
  id: string;
  reporterId: string;
  reporterName: string;
  targetType: TipoObjetivoReporte;
  targetId: string;
  /** Usuario responsable del contenido reportado */
  targetUserId: string;
  targetUserName: string;
  targetUserSuspendido: boolean;
  partidaId: string | null;
  motivo: MotivoReporte;
  texto: string | null;
  /** Copia del texto reportado en el momento del reporte */
  snapshot: string | null;
  estado: EstadoReporte;
  /** Fecha ISO 8601 */
  createdAt: string;
}

export interface UsuarioBloqueadoDTO {
  id: string;
  name: string;
  imagen: string | null;
}
