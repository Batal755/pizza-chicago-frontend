// Форматирует число в цену с рублёвым символом, напр. 700 -> "700 ₽".
export function formatPrice(value: number): string {
  const rounded = Math.round(value);
  // Разделяем разряды неразрывным пробелом для аккуратного вида.
  const grouped = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} ₽`;
}
