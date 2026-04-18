import { TipoFutbolin, TipoLugar } from "futbol-in-core/enum";

export interface IMapItem {
    nombre: string,
    direccion: string,
    lat: number,
    lng: number,
    googlePlaceId: string,
    tipoLugar: TipoLugar,
    tipoFutbolin: TipoFutbolin,
    comentarios: string,
}