export const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 2
});

export function formatTry(amount: number) {
  return TRY_FORMATTER.format(amount);
}
