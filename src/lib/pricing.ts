/* Shipping estimate. Formula and limits are unchanged from the approved calculator:
   chargeable = max(actual, volumetric L*W*H/6000), air limit 300 kg, price per kg from settings.
   The approved per-kg price applies to China only. Add an origin here only with an approved rate. */
export const AIR_LIMIT_KG = 300;
export const ORIGINS = [
  { id: 'cn', label: 'الصين', hasRate: true },
  { id: 'sa', label: 'داخل السعودية', hasRate: false },
  { id: 'other', label: 'دولة أخرى', hasRate: false },
] as const;
export type OriginId = (typeof ORIGINS)[number]['id'];

export function estimate(i: { origin: OriginId; cartons: number; length: number; width: number; height: number; weight: number; pricePerKg: number }) {
  const actual = i.cartons * i.weight;
  const volumetric = i.cartons * ((i.length * i.width * i.height) / 6000);
  const chargeable = Math.max(actual, volumetric);
  const hasRate = ORIGINS.some(o => o.id === i.origin && o.hasRate);
  const overLimit = hasRate && chargeable > AIR_LIMIT_KG;
  const cost = hasRate && !overLimit ? chargeable * (i.pricePerKg || 65) : null;
  return { actual, volumetric, chargeable, hasRate, overLimit, cost };
}
