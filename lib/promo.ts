export const PROMO_ACTIVE = true
export const PROMO_END_DATE = new Date("2026-09-30T23:59:59")
export const PROMO_DISCOUNT = 0.5

export function isPromoActive() {
  return PROMO_ACTIVE && Date.now() < PROMO_END_DATE.getTime()
}