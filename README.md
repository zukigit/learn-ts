# Learn TypeScript

A simple, step-by-step project for learning TypeScript, from the basics to advanced type-level programming.

Each lesson is one folder with:

- `main.ts` - a small program you can run
- `README.md` - a short explanation of the topic

## Setup

```bash
npm install
```

## How to run a lesson

```bash
npm run lesson 01_hello_world
npm run lesson 7               # the number works too
npm run lesson                 # list all lessons
npm run check                  # type-check every lesson with tsc
```

`npm run lesson` uses [tsx](https://tsx.is), which runs TypeScript **without** checking types.
Use `npm run check` (or your editor) to see type errors.

## Lessons

Follow them in order. Each lesson builds on the ones before it.

✅ = studied

### Part 1 - Getting started

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 01 | [Hello World](src/01_hello_world/README.md)                               | `console.log`, `tsx`, `tsc`        |
| 02 | [Type Annotations](src/02_type_annotations/README.md)                     | `: type`, type inference           |
| 03 | [Console and Templates](src/03_console_and_templates/README.md)           | `` `${}` ``, `console.table`, formatting |

### Part 2 - Basics

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 04 | [Variables](src/04_variables/README.md)                                   | `const`, `let`, block scope        |
| 05 | [Primitive Types](src/05_primitive_types/README.md)                       | `string`, `number`, `bigint`, `boolean` |
| 06 | [Special Types](src/06_special_types/README.md)                           | `any`, `unknown`, `void`, `never`  |
| 07 | [Functions](src/07_functions/README.md)                                   | optional, default, rest, arrow     |
| 08 | [Control Flow](src/08_control_flow/README.md)                             | `if`, `switch`, `for...of`, truthy |
| 09 | [Arrays and Tuples](src/09_arrays_and_tuples/README.md)                   | `T[]`, `readonly`, `[A, B]`        |

### Part 3 - Shaping data

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 10 | [Objects](src/10_objects/README.md)                                       | object types, `?`, `readonly`, spread |
| 11 | [Type Aliases and Interfaces](src/11_type_aliases_and_interfaces/README.md) | `type`, `interface`, `extends`, `&` |
| 12 | [Union and Literal Types](src/12_union_and_literal_types/README.md)       | `A \| B`, `"up" \| "down"`, `as const` |
| 13 | [Narrowing](src/13_narrowing/README.md)                                   | `typeof`, `in`, `instanceof`, `is` |
| 14 | [Enums](src/14_enums/README.md)                                           | `enum`, const-object alternative   |
| 15 | [null and undefined](src/15_null_and_undefined/README.md)                 | `?.`, `??`, `!`                    |

### Part 4 - Classes and errors

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 16 | [Classes](src/16_classes/README.md)                                       | fields, `private`, `#private`, `static`, getters |
| 17 | [Inheritance and Abstract](src/17_inheritance_and_abstract/README.md)     | `extends`, `abstract`, `implements` |
| 18 | [Error Handling](src/18_error_handling/README.md)                         | `try/catch`, custom errors, Result type |

### Part 5 - Collections and functions

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 19 | [Strings](src/19_strings/README.md)                                       | string methods, regex              |
| 20 | [Array Methods](src/20_array_methods/README.md)                           | `map`, `filter`, `reduce`, `toSorted` |
| 21 | [Maps and Sets](src/21_maps_and_sets/README.md)                           | `Map<K, V>`, `Set<T>`              |
| 22 | [Closures and Callbacks](src/22_closures_and_callbacks/README.md)         | closures, higher-order functions   |

### Part 6 - The type system

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 23 | [Generics](src/23_generics/README.md)                                     | `<T>`, constraints, generic classes |
| 24 | [keyof, typeof, Indexed Access](src/24_keyof_typeof_indexed/README.md)    | `keyof T`, `typeof x`, `T["k"]`    |
| 25 | [Utility Types](src/25_utility_types/README.md)                           | `Partial`, `Pick`, `Omit`, `Record` |
| 26 | [Mapped Types](src/26_mapped_types/README.md)                             | `[K in keyof T]`, key remapping    |
| 27 | [Conditional Types](src/27_conditional_types/README.md)                   | `T extends U ? X : Y`, `infer`     |
| 28 | [Template Literal Types](src/28_template_literal_types/README.md)         | `` `on${Capitalize<K>}` ``         |
| 29 | [Discriminated Unions](src/29_discriminated_unions/README.md)             | tagged unions, exhaustiveness      |

### Part 7 - Modules, async, and the real world

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 30 | [Modules](src/30_modules/README.md)                                       | `import`, `export`, `import type`  |
| 31 | [Promises and async/await](src/31_promises_async_await/README.md)         | `Promise<T>`, `Promise.all`, abort |
| 32 | [Iterators and Generators](src/32_iterators_generators/README.md)         | `function*`, `Symbol.iterator`, `for await` |
| 33 | [Node.js I/O](src/33_node_io/README.md)                                   | argv, env, files, stdin/stdout     |
| 34 | [JSON and Validation](src/34_json_and_validation/README.md)               | `unknown`, type guards, schemas    |

### Part 8 - Advanced

| #  | Lesson                                                                    | Topic                              |
|----|---------------------------------------------------------------------------|------------------------------------|
| 35 | [Declaration Files](src/35_declaration_files/README.md)                   | `.d.ts`, `declare`, augmentation   |
| 36 | [Decorators](src/36_decorators/README.md)                                 | `@decorator`, factories            |
| 37 | [Overloads and satisfies](src/37_overloads_and_satisfies/README.md)       | overloads, `satisfies`, `as`, `const T` |
| 38 | [Advanced Patterns](src/38_advanced_patterns/README.md)                   | branded types, typed builders, `using` |
| 39 | [tsconfig and Tooling](src/39_tsconfig_and_tooling/README.md)             | `strict`, compiler options, ecosystem |

## Tips

- Read the lesson's `README.md` first, then read and run `main.ts`.
- Lines marked `// ERROR` are commented out on purpose. Uncomment them and run `npm run check` to see the error.
- Hover over variables in your editor to see their inferred types.
- Do the **"Try it yourself"** exercises at the end of each README.
- The official handbook is a great next step: https://www.typescriptlang.org/docs/handbook/
