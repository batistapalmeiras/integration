export function parseInteger(value: string | null, min: number, max: number): number | null {
  const number = Number(value);

  return value && Number.isInteger(number) && number >= min && number <= max ? number : null;
}
