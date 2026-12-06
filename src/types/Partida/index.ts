import type {
  EstadoPartida,
  EstadoPartidaGuardado,
  NivelPartida,
  OrigenZona,
  RolParticipante,
  TipoInicioPartida,
} from "../../enum/Partida/index.js";
import type { TipoFutbolin } from "../../enum/Futbolin/index.js";
import type { Posicion } from "../../enum/User/Posicion.js";
import type { ICoords } from "../Spot/Coords.js";
import type { UserDTO } from "../User/UserDTO.js";

/** Zona de juego de un usuario. Solo la ve su dueño. */
export interface ZonaDTO {
  centro: ICoords;
  radioKm: number;
  /** "Salamanca, Salamanca" o "Tu ubicación" */
  label: string;
  origen: OrigenZona;
}

export interface ParticipanteDTO {
  id: string;
  name: string;
  /** URL firmada del avatar, o null si no tiene */
  imagen: string | null;
  posicion: Posicion | null;
  rol: RolParticipante;
  /** Fecha ISO 8601 */
  joinedAt: string;
}

/** Datos del futbolín copiados en la partida al crearla */
export interface SpotPartidaDTO {
  id: string;
  nombre: string;
  ciudad: string;
  tipoFutbolin: TipoFutbolin;
  googlePlaceId: string;
  coords: ICoords;
}

/** Lo que el usuario que consulta puede hacer con la partida */
export interface ViewerPartidaDTO {
  esCreador: boolean;
  esParticipante: boolean;
  puedeApuntarse: boolean;
}

export interface PartidaDTO {
  id: string;
  spot: SpotPartidaDTO;
  creadorId: string;
  tipoInicio: TipoInicioPartida;
  /** Fechas ISO 8601 (UTC). Mostrar siempre en la hora local del dispositivo. */
  inicio: string;
  /** A partir de este momento ya no se puede apuntar nadie */
  cierreAt: string;
  /** A partir de este momento la partida se da por finalizada */
  finAt: string;
  estadoGuardado: EstadoPartidaGuardado;
  /** Estado para mostrar, calculado en el momento de la respuesta */
  estado: EstadoPartida;
  /** Jugadores que busca el creador; null = partida abierta */
  plazasBuscadas: number | null;
  /** Máximo de participantes contando al creador */
  plazasMax: number;
  numParticipantes: number;
  participantes: ParticipanteDTO[];
  nota: string | null;
  nivel: NivelPartida | null;
  posicionBuscada: Posicion | null;
  numMensajes: number;
  createdAt: string;
  viewer: ViewerPartidaDTO;
}

export interface MensajePartidaDTO {
  id: string;
  partidaId: string;
  autorId: string;
  autorName: string;
  texto: string;
  /** Fecha ISO 8601 */
  createdAt: string;
  clientId?: string;
}

export interface MensajesPartidaDTO {
  /** En orden cronológico ascendente */
  mensajes: MensajePartidaDTO[];
  hasMore: boolean;
  /** true cuando la partida ha terminado y ya no admite mensajes */
  cerrado: boolean;
}

/** Límites que el servidor aplica, para que los clientes no los dupliquen */
export interface PartidasConfigDTO {
  radiosKm: number[];
  radioDefaultKm: number;
  notaMax: number;
  mensajeMax: number;
  plazasMin: number;
  plazasMax: number;
  maxPartidasActivas: number;
  programadaMinMinutos: number;
  programadaMaxDias: number;
}

/** Datos propios del usuario autenticado (GET /user/me) */
export interface MeDTO {
  user: UserDTO;
  /** URL firmada del avatar */
  imagen: string | null;
  zona: ZonaDTO | null;
  notificaciones: { partidasZona: boolean };
  partidasJugadas: number;
  suspendido: boolean;
  normasPartidasAceptadas: boolean;
}
