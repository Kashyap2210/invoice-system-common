/**
 * Rounds a decimal number to a fixed number of decimal places and returns it
 * as a number (not a string).
 *
 * Internally converts the input to a number, applies `toFixed`,
 * and parses the result back to a floating-point number.
 *
 * @param decimalNumber - The number (or numeric string) to round.
 * @param n - The number of decimal places to keep. Defaults to 2.
 * @returns The rounded number with up to `n` decimal places.
 *
 * @example
 * getDecimalNoUptoNPlaces(3.14159)        // 3.14
 * getDecimalNoUptoNPlaces("2.71828", 3)  // 2.718
 */
export function getDecimalNoUptoNPlaces(
  decimalNumber: number | string,
  n: number = 2
): number {
  return parseFloat(Number(decimalNumber).toFixed(n));
}

/**
 * Checks whether two decimal numbers are within a specified tolerance.
 *
 * The comparison is inclusive, meaning it returns `true` if the absolute
 * difference between the numbers is less than or equal to the tolerance.
 *
 * @param a - The first number to compare.
 * @param b - The second number to compare.
 * @param tolerance - The maximum allowed difference between `a` and `b`.
 *                    Defaults to 0.5.
 * @returns `true` if the numbers are within tolerance, otherwise `false`.
 *
 * @example
 * areDecimalNumbersWithinTolerance(10.2, 10.6) // true
 * areDecimalNumbersWithinTolerance(10.2, 10.8) // false
 */
export function areDecimalNumbersWithinTolerance(
  a: number,
  b: number,
  tolerance: number = 0.5
): boolean {
  return Math.abs(a - b) <= tolerance;
}
