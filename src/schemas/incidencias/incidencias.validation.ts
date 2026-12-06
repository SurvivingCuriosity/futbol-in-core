import { z } from "zod";

import { mongoId } from "../common.js";

// Se sigue exportando desde aquí por compatibilidad con versiones anteriores
export { mongoId };

export const crearIncidenciaSchema = z.object({
  texto: z.string().max(1000).optional().default(""),
});
export type CrearIncidenciaBody = z.infer<typeof crearIncidenciaSchema>;

export const incidenciaIdParamsSchema = z.object({ id: mongoId });
export type IncidenciaIdParam = z.infer<typeof incidenciaIdParamsSchema>;

export const spotIdParamsSchema = z.object({ spotId: mongoId });
export type SpotIdParam = z.infer<typeof spotIdParamsSchema>;

export const resolverIncidenciaSchema = z.object({
  resuelto: z.boolean().optional().default(true),
});
export type ResolverIncidenciaBody = z.infer<typeof resolverIncidenciaSchema>;

export const spotIncidenciaParamsSchema = z.object({
  spotId: mongoId,
  id: mongoId,
});
export type SpotIncidenciaParams = z.infer<typeof spotIncidenciaParamsSchema>;
