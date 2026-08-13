export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-GT", { style: "currency", currency: "GTQ", minimumFractionDigits: 2 }).format(value).replace("GTQ", "Q");
}
