export function getDecimalNoUptoNPlaces(
  decimalNumber: number,
  n: number = 2
): number {
  return parseFloat(decimalNumber.toFixed(n));
}
