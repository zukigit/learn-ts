// Named imports
import { add, circleArea } from "./math.ts";
// Rename on import
import { PI as pi } from "./math.ts";
// Import everything as a namespace object
import * as math from "./math.ts";
// From a barrel file: a value and a type
import { Cart, type Item } from "./shop/index.ts";
// Built-in Node modules use the "node:" prefix
import path from "node:path";

console.log("add:", add(2, 3));
console.log("circleArea:", circleArea(2).toFixed(2), "pi:", pi);
console.log("namespace:", Object.keys(math));

const pen: Item = { name: "pen", price: 1.5 };
const cart = new Cart("USD").add(pen).add({ name: "book", price: 12 });
console.log("cart total:", cart.total());

console.log("this file:", path.basename(import.meta.filename));

// Dynamic import: load a module later, returns a Promise.
const lazy = await import("./math.ts");
console.log("dynamic import:", lazy.add(10, 20));
