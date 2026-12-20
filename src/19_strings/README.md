# 19 - Strings

Working with text.

## Key ideas

- Strings are **immutable**. Every method returns a **new** string.
- Common methods:

| Method                          | Does                         |
|---------------------------------|------------------------------|
| `trim`, `trimStart`, `trimEnd`  | remove whitespace            |
| `toUpperCase`, `toLowerCase`    | change case                  |
| `includes`, `startsWith`, `endsWith` | search (returns boolean) |
| `indexOf`, `lastIndexOf`        | position, or `-1`            |
| `slice(start, end)`             | substring (negative = from end) |
| `split(sep)`, `array.join(sep)` | string ⇄ array               |
| `replace`, `replaceAll`         | substitute text              |
| `padStart`, `padEnd`, `repeat`  | formatting                   |
| `at(i)`                         | character at index (negative OK) |

- **Regular expressions**: `/pattern/flags`, with `test`, `match`, `matchAll`, `exec`.
- Use `localeCompare` to sort strings naturally.

## Example

```ts
const slug = "  Hello World  ".trim().toLowerCase().replaceAll(" ", "-");
// "hello-world"
```

## Run it

```bash
npm run lesson 19_strings
```

## Try it yourself

- Write `capitalize("hello")` → `"Hello"`.
- Write `isPalindrome("racecar")`.
- Count how many vowels are in a sentence.
