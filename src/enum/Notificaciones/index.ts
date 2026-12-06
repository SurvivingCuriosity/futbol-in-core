export enum TipoNotificacion {
  /** Alguien busca partida dentro de tu zona (sujeta a tope diario y silencio nocturno) */
  PARTIDA_NUEVA_ZONA = "partida_nueva_zona",
  PARTIDA_APUNTADO = "partida_apuntado",
  PARTIDA_SALIDA = "partida_salida",
  PARTIDA_EXPULSADO = "partida_expulsado",
  PARTIDA_CANCELADA = "partida_cancelada",
  PARTIDA_RECORDATORIO = "partida_recordatorio",
  CHAT_MENSAJE = "chat_mensaje",
}

/** Canales de notificación de Android (el usuario puede silenciar cada uno) */
export enum CanalAndroid {
  PARTIDAS_ZONA = "partidas-zona",
  MIS_PARTIDAS = "mis-partidas",
  CHAT = "chat",
}

export enum PlataformaDispositivo {
  IOS = "ios",
  ANDROID = "android",
}
