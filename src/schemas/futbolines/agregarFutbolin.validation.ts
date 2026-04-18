import { z } from "zod";

export const agregarFutbolinSchema = z.object({
  nombre: z
    .string("No has introducido el bar o dirección")
    .nonempty("El bar o dirección no puede estar vacío"),
  direccion: z
    .string("El campo 'direccion' es requerido.")
    .nonempty("El campo 'direccion' no puede estar vacío."),
  coordinates: z
    .array(
      z.number("Las coordenadas deben ser números"),
      "El campo coordenadas es obligatorio"
    )
    .length(2, "El campo coordenadas debe tener dos elementos"),
  googlePlaceId: z
    .string("El campo 'googlePlaceId' es requerido.")
    .nonempty("El campo 'googlePlaceId' no puede estar vacío."),
  ciudad: z
    .string("El campo 'ciudad es requerido.'")
    .nonempty("El campo 'ciudad' no puede estar vacío."),
  tipoLugar: z
    .string("El campo 'tipoLugar' es requerido.")
    .nonempty("El campo 'tipoLugar' no puede estar vacío."),
  tipoFutbolin: z
    .string("El campo 'tipoFutbolin' es requerido.")
    .nonempty("El campo 'tipoFutbolin' no puede estar vacío."),
  distribucion: z
    .string("El campo 'distribucion' es requerido.")
    .nonempty("El campo 'distribucion' no puede estar vacío."),
  comentarios: z.string("El campo 'comentarios' es requerido."),
});

export type AgregarFutbolin = z.infer<typeof agregarFutbolinSchema>;
