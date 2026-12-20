# 36 - Decorators

Wrapping classes and their members with reusable behavior.

## Key ideas

- A decorator is a **function** applied with `@name` above a class or member.
- This lesson uses **standard (TC39) decorators**, the default since TypeScript 5.
  (Older projects use `"experimentalDecorators": true` - a different API.)
- Signature: `(target, context) => replacement | void`
  - `target` - the thing being decorated (method, class, or `undefined` for fields)
  - `context` - info like `context.name`, `context.kind`, `context.addInitializer`
- Kinds: class, method, getter/setter, field, `accessor`.
- **Decorator factory**: `@retry(3)` - a function that returns a decorator.
- Good uses: logging, retry, caching, validation, auto-binding, registering.
- Frameworks like Angular and NestJS rely heavily on decorators.

## Example

```ts
function log(target: Function, context: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: unknown[]) {
    console.log(`calling ${String(context.name)}`);
    return target.apply(this, args);
  };
}

class Api {
  @log fetch() {}
}
```

## Run it

```bash
npm run lesson 36_decorators
```

## Try it yourself

- Write `@timing` that prints how long a method took.
- Write `@memo` that caches a method's result per argument.
