// A declaration file: types only, no code. Describes legacy.js.
export declare function slugify(text: string): string;

export declare const VERSION: string;

export interface Logger {
  log(msg: string): void;
  level: "debug" | "info" | "warn";
}

export declare function createLogger(prefix: string): Logger;
