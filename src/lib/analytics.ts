// Google Analytics 4 is only active when a valid Measurement ID is set.
const raw = process.env.NEXT_PUBLIC_GA_ID ?? "";

export const gaId = /^G-[A-Z0-9]{6,}$/.test(raw.trim()) ? raw.trim() : "";
