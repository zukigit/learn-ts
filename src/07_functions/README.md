# 07 - Functions

Reusable blocks of code with typed inputs and outputs.

## Key ideas

- Parameters need types: `function add(a: number, b: number)`.
- The return type comes after the `)`: `): number`. It can be inferred.
- **Arrow functions**: `const add = (a: number, b: number) => a + b;`
- **Optional** parameter: `name?: string` (may be `undefined`).
- **Default** value: `exp: number = 2`.
- **Rest** parameters: `...nums: number[]` collects extra args into an array.
- **Function types** describe a function: `(x: number, y: number) => number`.
- Functions are values. You can store them and pass them around.

## Example

```ts
type MathOp = (x: number, y: number) => number;

const add: MathOp = (a, b) => a + b;

function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}
```

## Run it

```bash
npm run lesson 07_functions
```

## Try it yourself

- Write `average(...nums: number[]): number`.
- Call `add(1)` with a missing argument and read the error.
