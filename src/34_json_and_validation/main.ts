// JSON.parse returns `any`. Treat outside data as `unknown` and VALIDATE it.

interface User {
  id: number;
  name: string;
  email?: string;
  tags: string[];
}

// ---- 1. Hand-written type guard ----
function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isUser(v: unknown): v is User {
  return (
    isObject(v) &&
    typeof v["id"] === "number" &&
    typeof v["name"] === "string" &&
    (v["email"] === undefined || typeof v["email"] === "string") &&
    Array.isArray(v["tags"]) &&
    v["tags"].every((t) => typeof t === "string")
  );
}

const good = '{"id": 1, "name": "Ann", "tags": ["admin"]}';
const bad = '{"id": "1", "name": "Bob"}';

for (const text of [good, bad]) {
  const data: unknown = JSON.parse(text);
  if (isUser(data)) console.log("valid user:", data.name, data.tags);
  else console.log("invalid user:", text);
}

// ---- 2. Assertion function: throws if invalid ----
function assertUser(v: unknown): asserts v is User {
  if (!isUser(v)) throw new TypeError("Not a valid User");
}
const parsed: unknown = JSON.parse(good);
assertUser(parsed);
console.log("after assert, parsed.id =", parsed.id); // parsed: User now

// ---- 3. A tiny schema library (how zod/valibot work inside) ----
type Schema<T> = { parse(v: unknown, path?: string): T };
type Infer<S> = S extends Schema<infer T> ? T : never;

const str: Schema<string> = {
  parse(v, path = "value") {
    if (typeof v !== "string") throw new TypeError(`${path} must be a string`);
    return v;
  },
};
const num: Schema<number> = {
  parse(v, path = "value") {
    if (typeof v !== "number") throw new TypeError(`${path} must be a number`);
    return v;
  },
};
function array<T>(item: Schema<T>): Schema<T[]> {
  return {
    parse(v, path = "value") {
      if (!Array.isArray(v)) throw new TypeError(`${path} must be an array`);
      return v.map((x, i) => item.parse(x, `${path}[${i}]`));
    },
  };
}
function object<S extends Record<string, Schema<unknown>>>(
  shape: S,
): Schema<{ [K in keyof S]: Infer<S[K]> }> {
  return {
    parse(v, path = "value") {
      if (!isObject(v)) throw new TypeError(`${path} must be an object`);
      const out: Record<string, unknown> = {};
      for (const key in shape) out[key] = shape[key]!.parse(v[key], `${path}.${key}`);
      return out as { [K in keyof S]: Infer<S[K]> };
    },
  };
}

// Define the schema ONCE; the type is derived from it.
const ProductSchema = object({ name: str, price: num, sizes: array(str) });
type Product = Infer<typeof ProductSchema>; // { name: string; price: number; sizes: string[] }

const p: Product = ProductSchema.parse(JSON.parse('{"name":"Tee","price":20,"sizes":["S","M"]}'));
console.log("product:", p);
try {
  ProductSchema.parse(JSON.parse('{"name":"Tee","price":20,"sizes":["S",5]}'));
} catch (e) {
  console.log("schema error:", (e as Error).message);
}

// ---- JSON.stringify details ----
const withDate = { when: new Date(0), skip: undefined, fn: () => 1, n: 1 };
console.log(JSON.stringify(withDate)); // Date -> string, undefined & functions dropped
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2)); // pretty print

// reviver: turn ISO strings back into Dates
const revived = JSON.parse('{"when":"2024-01-01T00:00:00.000Z"}', (key, value) =>
  key === "when" ? new Date(value) : value,
) as { when: Date };
console.log("revived year:", revived.when.getUTCFullYear());
