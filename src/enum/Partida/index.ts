/** Estado que se guarda en base de datos */
export enum EstadoPartidaGuardado {
  ACTIVA = "activa",
  FINALIZADA = "finalizada",
  CANCELADA = "cancelada",
}

/** Estado que se muestra al usuario: se calcula con `getEstadoPartida` */
export enum EstadoPartida {
  ABIERTA = "abierta",
  COMPLETA = "completa",
  EN_CURSO = "en_curso",
  FINALIZADA = "finalizada",
  CANCELADA = "cancelada",
}

export enum NivelPartida {
  CASUAL = "casual",
  MEDIO = "medio",
  COMPETITIVO = "competitivo",
}

export enum TipoInicioPartida {
  AHORA = "ahora",
  EN_30 = "en_30",
  PROGRAMADA = "programada",
}

export enum RolParticipante {
  CREADOR = "creador",
  JUGADOR = "jugador",
}

/** De dónde sale el centro de la zona de juego de un usuario */
export enum OrigenZona {
  UBICACION = "ubicacion",
  MUNICIPIO = "municipio",
}
