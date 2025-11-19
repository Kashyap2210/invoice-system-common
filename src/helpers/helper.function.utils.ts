export function getDecimalNoUptoNPlaces(
  decimalNumber: number | string,
  n: number = 2
): number {
  console.log("decimalNumber", typeof decimalNumber);
  return parseFloat(Number(decimalNumber).toFixed(n));
}
