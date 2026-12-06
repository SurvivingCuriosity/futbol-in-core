import { z } from "zod";
import { NivelPartida, TipoInicioPartida } from "../../enum/Partida/index.js";
import { Posicion } from "../../enum/User/Posicion.js";
import { latSchema, lngSchema, mongoId } from "../common.js";
import {
  MENSAJE_PARTIDA_MAX,
  NOTA_PARTIDA_MAX,
  PLAZAS_MAX,
  PLAZAS_MIN,
  RADIOS_ZONA_KM,
} from "./limites.js";

/** Radio de zona: solo los valores de RADIOS_ZONA_KM (admite texto de query string) */
export const radioKmSchema = z.coerce
  .number("Radio inválido")
  .refine(
    (v) => (RADIOS_ZONA_KM as readonly number[]).includes(v),
    `El radio debe ser uno de: ${RADIOS_ZONA_KM.join(", ")} km`
  );

/**
 * Cuándo empieza la partida. "ahora" y "en_30" los calcula el servidor con su
 * propio reloj; solo las programadas envían un instante (ISO 8601 con zona).
 */
export const cuandoPartidaSchema = z.discriminatedUnion("tipo", [
  z.object({ tipo: z.literal(TipoInicioPartida.AHORA) }),
  z.object({ tipo: z.literal(TipoInicioPartida.EN_30) }),
  z.object({
    tipo: z.literal(TipoInicioPartida.PROGRAMADA),
    inicio: z.iso.datetime({ offset: true, error: "Fecha y hora inválidas" }),
  }),
]);
export type CuandoPartida = z.infer<typeof cuandoPartidaSchema>;

export const crearPartidaSchema = z.object({
  spotId: mongoId,
  cuando: cuandoPartidaSchema,
  /** Jugadores que se buscan. `null` = partida abierta, sin límite. */
  plazas: z
    .number("Indica cuántos jugadores buscas")
    .int()
    .min(PLAZAS_MIN, `Mínimo ${PLAZAS_MIN} jugador`)
    .max(PLAZAS_MAX, `Máximo ${PLAZAS_MAX} jugadores`)
    .nullable(),
  nota: z
    .string()
    .trim()
    .max(NOTA_PARTIDA_MAX, `La nota no puede superar ${NOTA_PARTIDA_MAX} caracteres`)
    .optional(),
  nivel: z.enum(NivelPartida).nullable().optional(),
  posicionBuscada: z
    .enum([Posicion.DELANTERO, Posicion.PORTERO, Posicion.POLIVALENTE])
    .nullable()
    .optional(),
});
export type CrearPartidaBody = z.infer<typeof crearPartidaSchema>;

/** Qué partidas se piden en el listado */
export const feedPartidasQuerySchema = z.discriminatedUnion("ambito", [
  /** Dentro de la zona de juego guardada del usuario */
  z.object({ ambito: z.literal("zona") }),
  /** Alrededor de un punto cualquiera (por ejemplo, estando de viaje) */
  z.object({
    ambito: z.literal("punto"),
    lat: latSchema,
    lng: lngSchema,
    radioKm: radioKmSchema,
  }),
  /** En un futbolín concreto */
  z.object({ ambito: z.literal("spot"), spotId: mongoId }),
  /** Las que he creado o a las que estoy apuntado */
  z.object({
    ambito: z.literal("mias"),
    estado: z.enum(["activas", "historial"]).default("activas"),
    before: mongoId.optional(),
  }),
]);
export type FeedPartidasQuery = z.infer<typeof feedPartidasQuerySchema>;

export const partidaIdParamsSchema = z.object({ id: mongoId });
export type PartidaIdParams = z.infer<typeof partidaIdParamsSchema>;

export const expulsarParamsSchema = z.object({ id: mongoId, userId: mongoId });
export type ExpulsarParams = z.infer<typeof expulsarParamsSchema>;

export const enviarMensajeSchema = z.object({
  texto: z
    .string()
    .trim()
    .min(1, "El mensaje no puede estar vacío")
    .max(MENSAJE_PARTIDA_MAX, `Máximo ${MENSAJE_PARTIDA_MAX} caracteres`),
  /** Identificador generado por el cliente para no duplicar al reintentar */
  clientId: z.string().min(1).max(64),
});
export type EnviarMensajeBody = z.infer<typeof enviarMensajeSchema>;

export const mensajesQuerySchema = z
  .object({
    limit: z.coerce.number().int().min(1).max(50).default(30),
    /** Mensajes anteriores a este id (cargar historial) */
    before: mongoId.optional(),
    /** Mensajes posteriores a este id (sondeo de novedades) */
    after: mongoId.optional(),
  })
  .refine((q) => !(q.before && q.after), "Usa `before` o `after`, no ambos");
export type MensajesQuery = z.infer<typeof mensajesQuerySchema>;
