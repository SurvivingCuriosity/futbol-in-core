import { DistribucionFutbolin, TipoFutbolin, TipoLugar } from "../../enum";
import { Incidencia } from "./Incidencia";

export interface SpotDTO {
  id: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  googlePlaceId: string;
  coordinates: [number, number];
  tipoLugar: TipoLugar;
  tipoFutbolin: TipoFutbolin;
  distribucion: DistribucionFutbolin;
  comentarios: string;
  addedByUserId: string;
  incidencias: Incidencia[];
  createdAt?: Date;
  updatedAt?: Date;
  destacado?: boolean;
}
