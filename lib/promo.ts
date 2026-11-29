export const PROMO_ACTIVE = true
export const PROMO_END_DATE = new Date("2026-11-14T23:59:59")
export const PROMO_DISCOUNT = 0.5
export const PROMO_LABEL = "El Buen Fin"

export function isPromoActive() {
  return PROMO_ACTIVE && Date.now() < PROMO_END_DATE.getTime()
}