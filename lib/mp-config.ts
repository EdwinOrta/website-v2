/**
 * Configuración del flujo de pago con Mercado Pago (lado cliente).
 *
 * La base de las Cloud Functions es determinista: región us-central1 +
 * nombre del proyecto Firebase (somoscandelay-picapica). Si cambias la
 * región en functions/index.ts (setGlobalOptions), actualiza esta URL.
 */
export const MP_FUNCTIONS_BASE =
  "https://us-central1-somoscandelay-picapica.cloudfunctions.net"

export const WHATSAPP_URL = "https://wa.me/525579388566"
