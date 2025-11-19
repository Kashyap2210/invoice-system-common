export function getDecimalNoUptoNPlaces(
  decimalNumber: number,
  n: number = 2
): number {
  console.log("decimalNumber", decimalNumber);
  return parseFloat(decimalNumber.toFixed(n));
}
