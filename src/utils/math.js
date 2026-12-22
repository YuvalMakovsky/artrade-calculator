export function sanitizeDecimal(value) {
  const cleaned = String(value).replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  if (parts.length <= 2) return cleaned;
  return `${parts[0]}.${parts.slice(1).join("")}`;
}

export function formatNumber(value) {
  if (!Number.isFinite(value)) return "";
  return value % 1 === 0 ? value.toFixed(0) : value.toFixed(2);
}
