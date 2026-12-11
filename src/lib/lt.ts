/** Picks the Lithuanian noun form for a count: [1 / 21, 2–9 / 22–29, 0 / 10–20]. */
export function plural(n: number, forms: [one: string, few: string, many: string]): string {
  const d = n % 10
  const t = n % 100
  const form = d === 1 && t !== 11 ? forms[0] : d >= 2 && (t < 10 || t > 20) ? forms[1] : forms[2]
  return `${n} ${form}`
}
