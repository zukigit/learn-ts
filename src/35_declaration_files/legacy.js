// Plain JavaScript with no types (imagine an old library).
export function slugify(text) {
  return text.trim().toLowerCase().replace(/\s+/g, "-");
}

export const VERSION = "1.2.0";

export function createLogger(prefix) {
  return {
    log: (msg) => console.log(`[${prefix}] ${msg}`),
    level: "info",
  };
}
