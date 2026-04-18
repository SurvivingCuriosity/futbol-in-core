import { UserRole } from "futbol-in-core/enum";
import { UserDTO } from "../types/User";


export const esGod = (u:UserDTO) => {
    return u.role.includes(UserRole.GOD)
}