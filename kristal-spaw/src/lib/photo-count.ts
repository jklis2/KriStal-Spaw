/** Polish plural of a photo count, e.g. "1 zdjęcie", "3 zdjęcia", "14 zdjęć". */
export function photoCountLabel(count: number): string {
  const lastDigit = count % 10;
  const lastTwo = count % 100;
  if (count === 1) return "1 zdjęcie";
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return `${count} zdjęcia`;
  return `${count} zdjęć`;
}
