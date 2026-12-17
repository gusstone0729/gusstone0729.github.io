const lifted: Record<string, string> = {
  "#1c1915": "#f4efe4",
  "#5e584e": "#d9cbb8",
  "#7a2f24": "#e8927c",
};

export function inkLine(color: string): string {
  return lifted[color.trim().toLowerCase()] ?? "#f4efe4";
}
