import { stylesData } from "../data/styles";
import type { RemixResult, StyleType } from "../types";

export function generateRemix(prompt: string, style: StyleType): RemixResult {
  const selectedStyle = stylesData[style];

  return {
    id: crypto.randomUUID(),
    prompt,
    style,
    title: `${selectedStyle.titlePrefix} ${prompt}`,
    subtitle: selectedStyle.subtitle,
    buttonText: selectedStyle.buttonText,
    colors: selectedStyle.colors,
    fonts: selectedStyle.fonts,
    sections: selectedStyle.sections,
    previews: selectedStyle.previews,
  };
}
