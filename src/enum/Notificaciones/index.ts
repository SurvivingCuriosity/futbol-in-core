export enum TipoNotificacion {
  /** Alguien busca partida dentro de tu zona (sujeta a tope diario y silencio nocturno) */
  PARTIDA_NUEVA_ZONA = "partida_nueva_zona",
  PARTIDA_APUNTADO = "partida_apuntado",
  PARTIDA_SALIDA = "partida_salida",
  PARTIDA_EXPULSADO = "partida_expulsado",
  PARTIDA_CANCELADA = "partida_cancelada",
  PARTIDA_RECORDATORIO = "partida_recordatorio",
  CHAT_MENSAJE = "chat_mensaje",
  /** Te han llamado a una mesa para jugar tu partido */
  TORNEO_TE_TOCA = "torneo_te_toca",
  /** Tu rival ha enviado el resultado y falta tu confirmación */
  TORNEO_CONFIRMAR = "torneo_confirmar",
  /** Tu rival ha rechazado el resultado que enviaste */
  TORNEO_RESULTADO_RECHAZADO = "torneo_resultado_rechazado",
  /** Alguien te ha invitado a formar equipo */
  EQUIPO_INVITACION = "equipo_invitacion",
}

/** Canales de notificación de Android (el usuario puede silenciar cada uno) */
export enum CanalAndroid {
  PARTIDAS_ZONA = "partidas-zona",
  MIS_PARTIDAS = "mis-partidas",
  CHAT = "chat",
  TORNEOS = "torneos",
}

export enum PlataformaDispositivo {
  IOS = "ios",
  ANDROID = "android",
}
