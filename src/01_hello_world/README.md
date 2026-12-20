# 01 - Hello World

Your first TypeScript program.

## Key ideas

- TypeScript is **JavaScript + types**. Every JS program is (almost) valid TS.
- Types are checked **before** the program runs, then they are erased.
  At runtime it is just plain JavaScript.
- Two tools in this repo:
  - `tsx` - runs a `.ts` file directly (fast, does **not** check types).
  - `tsc` - the TypeScript compiler. Here we use it only to **check** types.
- `console.log(...)` prints to the terminal.

## Example

```ts
const message: string = "Hello, World!";
console.log(message);
```

## Run it

```bash
npm run lesson 01_hello_world
npm run check          # type-check every lesson
```

## Try it yourself

- Change `message` to your name.
- Write `const message: string = 42;` and run `npm run check`. Read the error.
- Notice that `npm run lesson` still runs it! `tsx` does not check types.
