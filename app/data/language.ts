export type Language = "pt" | "en";

export function tr(language: Language, portuguese: string, english: string): string {
  return language === "en" ? english : portuguese;
}
