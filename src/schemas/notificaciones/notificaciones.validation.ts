import { z } from "zod";
import { PlataformaDispositivo } from "../../enum/Notificaciones/index.js";

const tokenSchema = z.string().min(10, "Token inválido").max(300);

export const registrarDispositivoSchema = z.object({
  token: tokenSchema,
  plataforma: z.enum(PlataformaDispositivo),
  appVersion: z.string().max(30).optional(),
});
export type RegistrarDispositivoBody = z.infer<typeof registrarDispositivoSchema>;

export const eliminarDispositivoSchema = z.object({ token: tokenSchema });
export type EliminarDispositivoBody = z.infer<typeof eliminarDispositivoSchema>;

export const preferenciasNotificacionesSchema = z.object({
  /** Recibir avisos de partidas nuevas dentro de mi zona */
  partidasZona: z.boolean(),
});
export type PreferenciasNotificacionesBody = z.infer<
  typeof preferenciasNotificacionesSchema
>;
