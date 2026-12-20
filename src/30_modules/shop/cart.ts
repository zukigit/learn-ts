// `import type` - only the type is imported; nothing exists at runtime.
import type { Currency, Item } from "./types.ts";

// Default export: one "main" thing per file.
export default class Cart {
  private items: Item[] = [];

  constructor(private currency: Currency = "USD") {}

  add(item: Item): this {
    this.items.push(item);
    return this; // allows chaining
  }

  total(): string {
    const sum = this.items.reduce((s, i) => s + i.price, 0);
    return `${sum.toFixed(2)} ${this.currency}`;
  }
}
