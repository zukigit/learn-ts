# 30 - Modules

Splitting code across files.

## Key ideas

- Every file with `import` / `export` is a **module** with its own scope.
- **Named export**: `export function add() {}` → `import { add } from "./math.ts"`.
- **Default export**: `export default class Cart` → `import Cart from "./cart.ts"`.
  (Prefer named exports - easier to rename/refactor and auto-import.)
- Rename: `import { PI as pi }`. Namespace: `import * as math`.
- `import type { X }` / `import { type X }` - import **only** a type.
  This repo enables `verbatimModuleSyntax`, which requires it.
- **Barrel files** (`index.ts`) re-export from several files.
- Node built-ins: `import path from "node:path"`.
- `await import("./x.ts")` - **dynamic import**, loads on demand.
- This repo uses ES modules (`"type": "module"` in `package.json`).

## Files in this lesson

```
30_modules/
├── main.ts
├── math.ts            named exports
└── shop/
    ├── index.ts       barrel (re-exports)
    ├── cart.ts        default export
    └── types.ts       types only
```

## Run it

```bash
npm run lesson 30_modules
```

## Try it yourself

- Add `subtract` to `math.ts` and use it.
- Remove `type` from `import type` in `cart.ts`. Still works? (It does, but `import type` documents intent and is erased.)
