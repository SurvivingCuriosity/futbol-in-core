export interface UsuarioEnRanking {
  id: string;
  posicion: number;
  usuario: string;
  spotsCreados: number;
  puntuacion: number;
  imagen: string;
  createdAt?: string;
  provincias?: string[];
  perfilCompleto?: boolean;
}