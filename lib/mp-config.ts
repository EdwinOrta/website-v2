/**
 * Configuración del flujo de pago con Mercado Pago (lado cliente).
 *
 * La base de las Cloud Functions es determinista: región us-central1 +
 * nombre del proyecto Firebase (somoscandelay-picapica). Si cambias la
 * región en functions/index.ts (setGlobalOptions), actualiza esta URL.
 */
// NEXT_PUBLIC_MP_FUNCTIONS_BASE permite apuntar el frontend al emulador local
// de Cloud Functions (http://127.0.0.1:5001/somoscandelay-picapica/us-central1)
// durante pruebas; por defecto se usa la URL de producción.
export const MP_FUNCTIONS_BASE =
  process.env.NEXT_PUBLIC_MP_FUNCTIONS_BASE ||
  "https://us-central1-somoscandelay-picapica.cloudfunctions.net"

export const WHATSAPP_URL = "https://wa.me/525579388566"
