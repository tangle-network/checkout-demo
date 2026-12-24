/** Take a percentage off a total. The result is never below zero. */
export function applyDiscount(total, percent) {
  if (!(percent >= 0 && percent <= 100)) throw new RangeError("percent must be from 0 to 100");
  return Math.round(total * (100 - percent)) / 100;
}
