import { z } from "zod";
import { OrigenZona } from "../../enum/Partida/index.js";
import { latSchema, lngSchema } from "../common.js";
import { radioKmSchema } from "../partidas/partidas.validation.js";

const municipioSchema = z
  .string()
  .trim()
  .min(1, "Elige un municipio")
  .max(120);

/**
 * Zona de juego: un centro (ubicación puntual del dispositivo o centro de un
 * municipio con formato "Municipio, Provincia") y un radio.
 * Sirve tanto para el cuerpo de PUT /user/zona como para la query de la vista previa.
 */
export const setZonaSchema = z.discriminatedUnion("origen", [
  z.object({
    origen: z.literal(OrigenZona.UBICACION),
    lat: latSchema,
    lng: lngSchema,
    radioKm: radioKmSchema,
  }),
  z.object({
    origen: z.literal(OrigenZona.MUNICIPIO),
    municipio: municipioSchema,
    radioKm: radioKmSchema,
  }),
]);
export type SetZonaBody = z.infer<typeof setZonaSchema>;

export const zonaPreviewQuerySchema = setZonaSchema;
export type ZonaPreviewQuery = SetZonaBody;
