import { z } from "zod";
import {
  AccionReporte,
  EstadoReporte,
  MotivoReporte,
  TipoObjetivoReporte,
} from "../../enum/Moderacion/index.js";
import { mongoId } from "../common.js";
import { TEXTO_REPORTE_MAX } from "../partidas/limites.js";

export const crearReporteSchema = z.object({
  targetType: z.enum(TipoObjetivoReporte),
  targetId: mongoId,
  motivo: z.enum(MotivoReporte),
  texto: z.string().trim().max(TEXTO_REPORTE_MAX).optional(),
});
export type CrearReporteBody = z.infer<typeof crearReporteSchema>;

export const userIdParamsSchema = z.object({ userId: mongoId });
export type UserIdParams = z.infer<typeof userIdParamsSchema>;

export const reporteIdParamsSchema = z.object({ id: mongoId });
export type ReporteIdParams = z.infer<typeof reporteIdParamsSchema>;

export const resolverReporteSchema = z.object({
  accion: z.enum(AccionReporte),
  nota: z.string().trim().max(TEXTO_REPORTE_MAX).optional(),
});
export type ResolverReporteBody = z.infer<typeof resolverReporteSchema>;

export const suspenderUsuarioSchema = z.object({
  motivo: z.string().trim().min(1, "Indica el motivo").max(TEXTO_REPORTE_MAX),
});
export type SuspenderUsuarioBody = z.infer<typeof suspenderUsuarioSchema>;

export const adminReportesQuerySchema = z.object({
  estado: z.enum(EstadoReporte).default(EstadoReporte.PENDIENTE),
  before: mongoId.optional(),
  limit: z.coerce.number().int().min(1).max(50).default(30),
});
export type AdminReportesQuery = z.infer<typeof adminReportesQuerySchema>;
