import { UserRole } from "futbol-in-core/enum";
import { UserDTO } from "../types/User";

export const esUsuarioVerificado = (u:UserDTO) => {
    return u.role.includes(UserRole.VERIFICADO)
}