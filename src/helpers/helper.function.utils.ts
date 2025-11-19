export function getDecimalNoUptoNPlaces(
  decimalNumber: number | string,
  n: number = 2
): number {
  return parseFloat(Number(decimalNumber).toFixed(n));
}
