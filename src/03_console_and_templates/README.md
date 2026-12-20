# 03 - Console and Template Strings

Printing values and building strings.

## Key ideas

- **Template literals** use backticks: `` `Hello, ${name}` ``.
  Anything inside `${ }` is evaluated and inserted.
- Template literals can span multiple lines.
- Number formatting: `.toFixed(2)`, `padStart`, `padEnd`.
- Console helpers:
  - `console.log` - normal output
  - `console.error` - error output (stderr)
  - `console.table` - pretty table for arrays of objects
- `console.log({ a, b })` is a quick way to print variables with their names.

## Example

```ts
const user = "Zuki";
console.log(`Hello, ${user}!`);
console.log(`${(4.5 * 3).toFixed(2)}`); // "13.50"
```

## Run it

```bash
npm run lesson 03_console_and_templates
```

## Try it yourself

- Print a small table of 3 products with `console.table`.
- Right-align a list of numbers using `padStart`.
