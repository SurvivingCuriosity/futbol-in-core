// recibe Salamanca, Salamanca devuelve Salamanca_Salamanca
export const encodeCiudad = (ciudad:string) => {
    const parts = ciudad.split(",")
    const provincia = parts.at(-1)!.trim()
    const municipio = parts.slice(0, -1).join(",").trim()
    return encodeURIComponent(`${municipio}_${provincia}`)
}
// recibe Salamanca_Salamanca devuelve Salamanca, Salamanca
export const decodeCiudad = (ciudad:string) => {
    return decodeURIComponent(ciudad).split('_').join(', ')
}