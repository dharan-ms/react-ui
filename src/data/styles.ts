import type { StyleType } from "../types";

type StyleConfig = {
  titlePrefix: string;
  subtitle: string;
  buttonText: string;
  colors: string[];
  fonts: {
    heading: string;
    body: string;
  };
  sections: string[];
  previews: string[];
};

export const stylesData: Record<StyleType, StyleConfig> = {
  minimal: {
    titlePrefix: "Clean interface for",
    subtitle: "Simple, modern, distraction-free design.",
    buttonText: "Get Started",
    colors: ["#ffffff", "#111111", "#d4d4d4", "#7c7c7c"],
    fonts: { heading: "Inter", body: "Open Sans" },
    sections: ["Hero", "Features", "Testimonials", "Footer"],
    previews: ["Minimal Hero", "Minimal Dashboard", "Minimal CTA"],
  },
  dark: {
    titlePrefix: "Bold dark experience for",
    subtitle: "Premium dark UI with strong contrast.",
    buttonText: "Explore Now",
    colors: ["#0f0f0f", "#1e1e1e", "#7f5af0", "#ffffff"],
    fonts: { heading: "Sora", body: "Inter" },
    sections: ["Hero", "Stats", "Features", "Pricing", "Footer"],
    previews: ["Dark Hero", "Dark Pricing", "Dark Feature Grid"],
  },
  glass: {
    titlePrefix: "Glassmorphism concept for",
    subtitle: "Soft blur layers with floating cards.",
    buttonText: "Try Design",
    colors: ["#dff6ff", "#ffffff", "#a5d8ff", "#6c63ff"],
    fonts: { heading: "Poppins", body: "Inter" },
    sections: ["Hero", "Cards", "Features", "CTA", "Footer"],
    previews: ["Glass Hero", "Glass Cards", "Glass Login"],
  },
  neon: {
    titlePrefix: "Futuristic neon UI for",
    subtitle: "Cyber style with glowing accents.",
    buttonText: "Launch Now",
    colors: ["#0a0a0a", "#00f5ff", "#ff00c8", "#ffffff"],
    fonts: { heading: "Orbitron", body: "Rajdhani" },
    sections: ["Hero", "Showcase", "Features", "CTA", "Footer"],
    previews: ["Neon Hero", "Neon Panel", "Neon Action Block"],
  },
  luxury: {
    titlePrefix: "Luxury premium layout for",
    subtitle: "Elegant, rich, polished presentation.",
    buttonText: "View Collection",
    colors: ["#111111", "#d4af37", "#f8f4e8", "#2c2c2c"],
    fonts: { heading: "Playfair Display", body: "Lato" },
    sections: ["Hero", "Brand Story", "Features", "Testimonials", "Footer"],
    previews: ["Luxury Hero", "Luxury Showcase", "Luxury CTA"],
  },
  modern: {
    titlePrefix: "Modern SaaS experience for",
    subtitle: "Fresh layout with strong product clarity.",
    buttonText: "Start Free",
    colors: ["#f8fafc", "#0f172a", "#3b82f6", "#cbd5e1"],
    fonts: { heading: "Manrope", body: "Inter" },
    sections: ["Hero", "Features", "Pricing", "FAQ", "Footer"],
    previews: ["Modern Hero", "Modern Pricing", "Modern Features"],
  },
};
