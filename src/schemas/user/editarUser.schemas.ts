import { z } from "zod";
import { Posicion } from "../../enum/User/Posicion.js";

export const editarUserBodySchema = z.object({
  nombre: z.string().trim().min(1).max(80).optional().nullable(),
  name: z.string().trim().min(1).max(80).optional().nullable(),
  posicion: z.enum(Posicion).optional().nullable(),
  ciudad: z.string().trim().min(1).max(80).optional().nullable(),
});

export type EditarUserBody = z.infer<typeof editarUserBodySchema>;

export const CambiarPasswordSchema = z.object({
  currentPassword: z.string().min(6),
  nuevaPassword: z.string().min(6),
  confirmNuevaPassword: z.string().min(6),
});
export type CambiarPasswordBody = z.infer<typeof CambiarPasswordSchema>;

export const CambiarEmailSchema = z.object({
  currentPassword: z.string().min(6),
  currentEmail: z.email(),
  nuevoEmail: z.email(),
  confirmNuevoEmail: z.email(),
});
export type CambiarEmailBody = z.infer<typeof CambiarEmailSchema>;


export const UserImageSchema = z.object({
  action: z.enum(["upload", "replace", "delete"]),
  currentImage: z.string().optional(),
  fileName: z.string().optional(),
});

export type UserImageRequestBody = z.infer<typeof UserImageSchema>;
