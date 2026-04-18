import z from "zod";

export const coordsQuerySchema = z.object({
  placeId: z.string().min(1, "placeId es requerido"),
});
export type CoordsQuery = z.infer<typeof coordsQuerySchema>;

export const baresAutoCompleteSchema = z.object({
  input: z.string().min(1, "input es requerido"),
});
export type BaresAutoCompleteQuery = z.infer<typeof baresAutoCompleteSchema>;

export const coordsFromStringSchema = z.object({
  string: z.string().min(1, "string es requerido"),
});
export type CoordsFromStringQuery = z.infer<typeof coordsFromStringSchema>;

export const searchMunicipioQuerySchema = z.object({
  q: z.string().min(1, "q es requerido"),
});
export type SearchMunicipioQuery = z.infer<typeof searchMunicipioQuerySchema>;