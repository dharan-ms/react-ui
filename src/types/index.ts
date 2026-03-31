export type StyleType =
  | "minimal"
  | "dark"
  | "glass"
  | "neon"
  | "luxury"
  | "modern";

export type RemixResult = {
  id: string;
  prompt: string;
  style: StyleType;
  title: string;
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
