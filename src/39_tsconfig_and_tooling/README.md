# 39 - tsconfig and Tooling

How a real TypeScript project is set up.

## tsconfig.json

The compiler reads `tsconfig.json`. This repo's config:

```jsonc
{
  "compilerOptions": {
    "target": "esnext",             // JS version to output
    "lib": ["esnext"],              // built-in APIs available (Map, Set.union...)
    "module": "nodenext",           // module system: follow Node's rules
    "moduleResolution": "nodenext",
    "moduleDetection": "force",     // every file is its own module
    "types": ["node"],              // load @types/node
    "strict": true,                 // ALL strict checks - always turn this on
    "noEmit": true,                 // only type-check; tsx runs the code
    "allowImportingTsExtensions": true, // allow `import "./x.ts"`
    "verbatimModuleSyntax": true,   // require `import type` for types
    "skipLibCheck": true            // don't check .d.ts in node_modules
  },
  "include": ["src"]
}
```

### What `"strict": true` turns on

| Option                         | Catches                                   |
|--------------------------------|-------------------------------------------|
| `strictNullChecks`             | using a value that might be `null`/`undefined` |
| `noImplicitAny`                | parameters with no type                   |
| `strictFunctionTypes`          | unsafe function parameter types           |
| `strictPropertyInitialization` | class fields never assigned               |
| `useUnknownInCatchVariables`   | `catch (e)` is `unknown`, not `any`       |
| `strictBindCallApply`, `alwaysStrict`, `noImplicitThis`, ... | more |

### Extra strictness worth considering

- `noUncheckedIndexedAccess` - `arr[i]` is `T | undefined`
- `exactOptionalPropertyTypes` - `prop?: T` can't be set to `undefined` explicitly
- `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`

## Building for production

To output JavaScript instead of only checking:

```jsonc
"noEmit": false,
"outDir": "dist",
"rewriteRelativeImportExtensions": true, // "./x.ts" -> "./x.js"
"declaration": true,                     // also emit .d.ts (for libraries)
"sourceMap": true
```

Then `npx tsc` and `node dist/main.js`.

## Tools you will meet

| Tool                 | What it does                                     |
|----------------------|--------------------------------------------------|
| `tsc`                | official compiler / type checker                 |
| `tsx`                | run `.ts` files directly (used in this repo)     |
| `node file.ts`       | Node 23.6+ can run TS directly (strips types, no enums/decorators) |
| Vite / esbuild / SWC | fast bundlers/transpilers for apps               |
| ESLint + `typescript-eslint` | lint rules on top of types               |
| Prettier / Biome     | formatting                                       |
| Vitest / Jest        | testing                                          |
| zod / valibot        | runtime validation (lesson 34)                   |

## Run it

```bash
npm run lesson 39_tsconfig_and_tooling
npm run check
```

## Try it yourself

- Turn on `noUncheckedIndexedAccess` in `tsconfig.json` and run `npm run check`.
  Fix the errors it finds in earlier lessons.
- Turn on `exactOptionalPropertyTypes` and see what breaks.
- Set up a `dist` build and run the compiled JS.
