# 18 - Error Handling

Dealing with things that go wrong.

## Key ideas

- `throw new Error("message")` stops the function and jumps to the nearest `catch`.
- `try { } catch (err) { } finally { }` - `finally` always runs.
- In `catch`, `err` is **`unknown`** (JS can throw anything, even a string).
  Check with `err instanceof Error` before using `.message`.
- **Custom errors**: `class MyError extends Error`. Set `this.name`.
- Re-throw errors you don't know how to handle.
- `new Error("msg", { cause: originalError })` adds context.
- **Result pattern**: return `{ ok: true, value } | { ok: false, error }`
  instead of throwing. The caller *must* check `ok`, and the error is in the type.

## throw or Result?

| Use            | When...                                          |
|----------------|--------------------------------------------------|
| `throw`        | real bugs, unexpected failures                   |
| `Result` type  | expected failures the caller should handle (bad input, not found) |

## Example

```ts
try {
  riskyThing();
} catch (err) {
  if (err instanceof Error) console.log(err.message);
  else throw err;
}
```

## Run it

```bash
npm run lesson 18_error_handling
```

## Try it yourself

- Write `safeDivide(a, b): Result<number>`.
- Add an `InsufficientFundsError` to the `BankAccount` from lesson 16.
