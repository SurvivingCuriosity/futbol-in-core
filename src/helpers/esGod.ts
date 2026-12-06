import { UserRole } from "../enum/User/Role.js";
import type { UserDTO } from "../types/User/UserDTO.js";


export const esGod = (u:UserDTO) => {
    return u.role.includes(UserRole.GOD)
}
