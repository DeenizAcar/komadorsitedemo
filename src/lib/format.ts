export function formatDate(iso: string, style: "long" | "short" = "short") {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });
}

export function verdict(score: number) {
  if (score >= 90) return "Başyapıt";
  if (score >= 80) return "Harika";
  if (score >= 70) return "İyi";
  if (score >= 50) return "Vasat";
  return "Zayıf";
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]!.toLocaleUpperCase("tr-TR"))
    .join("");
}

export const trLower = (s: string) => s.toLocaleLowerCase("tr-TR");
