export enum MotivoReporte {
  SPAM = "spam",
  OFENSIVO = "ofensivo",
  ACOSO = "acoso",
  SUPLANTACION = "suplantacion",
  OTRO = "otro",
}

export enum TipoObjetivoReporte {
  PARTIDA = "partida",
  MENSAJE = "mensaje",
  USUARIO = "usuario",
}

export enum EstadoReporte {
  PENDIENTE = "pendiente",
  RESUELTO = "resuelto",
  DESCARTADO = "descartado",
}

/** Qué hace un administrador al resolver un reporte */
export enum AccionReporte {
  DESCARTAR = "descartar",
  ELIMINAR_CONTENIDO = "eliminar_contenido",
  SUSPENDER = "suspender",
}
