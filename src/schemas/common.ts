import { z } from "zod";

export const mongoId = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "ObjectId inválido");

export const latSchema = z.coerce
  .number("Latitud inválida")
  .min(-90, "Latitud inválida")
  .max(90, "Latitud inválida");

export const lngSchema = z.coerce
  .number("Longitud inválida")
  .min(-180, "Longitud inválida")
  .max(180, "Longitud inválida");
