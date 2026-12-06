import { z } from "zod";

export const registerSchema = z.object({
  email: z.email("Email inválido"),
  username: z.string("Nombre de usuario inválido"),
  password: z
    .string("El campo 'contraseña' es requerido.")
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});
export type RegisterBody = z.infer<typeof registerSchema>;

export const verifyEmailSchema = z.object({
  email: z.email("Email inválido"),
  code: z.string("Código inválido")
})
export type VerifyEmailBody = z.infer<typeof verifyEmailSchema>

export const resendCodeSchema = z.object({
  email: z.email("Email inválido"),
})
export type ResendCodeBody = z.infer<typeof resendCodeSchema>

// futbol-in-core/schemas

export const googleSignInSchema = z.object({
  idToken: z.string().min(10),
});
export type GoogleSignInBody = z.infer<typeof googleSignInSchema>;

/** Inicio de sesión con Apple: token de identidad que devuelve el dispositivo */
export const appleSignInSchema = z.object({
  identityToken: z.string().min(10),
});
export type AppleSignInBody = z.infer<typeof appleSignInSchema>;

export const setUsernameSchema = z.object({
  username: z.string().min(3).max(20),
});
export type SetUsernameBody = z.infer<typeof setUsernameSchema>;  