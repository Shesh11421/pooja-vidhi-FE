export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pooja-vidhi-fe.vercel.app"
).replace(/\/+$/, "");

export function getSeoDescription(text: string, maxLength = 160) {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}
