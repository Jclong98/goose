export const BUTTON_VARIANTS = ["primary", "neutral", "ghost", "link", "danger"] as const;
export type GButtonVariant = (typeof BUTTON_VARIANTS)[number];
