/**
 * Combina classes CSS de forma segura
 * @param {...string} classes - Classes CSS para combinar
 * @returns {string} - String com classes combinadas
 */
export function cn(...classes) {
  return classes
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
