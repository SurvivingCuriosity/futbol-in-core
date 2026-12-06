import { Posicion } from "../../enum/User/Posicion";
import { AuthProvider } from "../../enum/User/AuthProvider";
import { UserRole } from "../../enum/User/Role";
import { UserStatus } from "../../enum/User/Status";

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  nombre: string | undefined | null;
  imagen: string;
  status: UserStatus;
  role: UserRole[];
  provider: AuthProvider;
  createdAt?: Date;
  posicion: Posicion | undefined | null;
  ciudad: string | undefined | null;
  partidasJugadas?: number;
}
