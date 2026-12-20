# 35 - Declaration Files (.d.ts)

Adding types to JavaScript you don't control.

## Key ideas

- A **`.d.ts`** file contains **only types** - no runnable code.
- When you `import "./legacy.js"`, TypeScript looks for `legacy.d.ts` next to it.
- `declare` says "this exists at runtime, trust me":
  - `declare function f(x: string): number;`
  - `declare const VERSION: string;`
- `declare global { ... }` adds global variables or extends built-in
  interfaces (**augmentation**) - e.g. adding `Array.prototype.last`.
- **Module augmentation**: `declare module "some-lib" { interface X { extra: string } }`
  adds fields to a library's types.
- Where types come from:
  1. Package ships its own (`"types"` field in its `package.json`)
  2. **DefinitelyTyped**: `npm i -D @types/<package>`
  3. You write a `.d.ts` yourself
- `tsc --declaration` generates `.d.ts` files from your `.ts` code (for publishing libraries).

> Changing built-in prototypes is shown here to explain augmentation.
> Avoid doing it in real code.

## Files in this lesson

```
35_declaration_files/
├── main.ts
├── legacy.js       untyped JS
├── legacy.d.ts     types for legacy.js
└── globals.d.ts    global augmentation
```

## Run it

```bash
npm run lesson 35_declaration_files
```

## Try it yourself

- Add a `capitalize(text)` function to `legacy.js` and declare it in `legacy.d.ts`.
- Make the declared type wrong on purpose (e.g. return `number`). Nothing catches it! `.d.ts` files are promises, not checks.
