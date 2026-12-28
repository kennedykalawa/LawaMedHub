/**
 * Formats numeric amounts into Kenyan Shillings (KSh) consistently.
 */
export function formatKsh(amount) {
  const num = Number(amount || 0);
  return `KSh ${num.toLocaleString('en-KE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Rounds currency calculations to 2 decimal places.
 */
export function roundMoney(amount) {
  return Math.round((Number(amount || 0) + Number.EPSILON) * 100) / 100;
}
