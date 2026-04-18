import { z } from "zod";

export const editarFutbolinSchema = z.object({
  tipoFutbolin: z
    .string("Introduce el tipo de futbolín")
    .nonempty("El campo 'tipoFutbolin' no puede estar vacío."),
  distribucion: z
    .string("Especifica la distribución del futbolín")
    .nonempty("El campo 'distribucion' no puede estar vacío."),
  comentarios: z.string().optional(),
});

export type EditarFutbolinBody = z.infer<typeof editarFutbolinSchema>;
