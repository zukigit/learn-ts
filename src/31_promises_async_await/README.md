# 31 - Promises and async/await

Working with things that take time (network, files, timers).

## Key ideas

- A **`Promise<T>`** is a value that will be ready later. It is either
  *pending*, *fulfilled* (with a `T`), or *rejected* (with an error).
- `async function` always returns a `Promise`.
- `await promise` pauses the function until the promise settles.
- Errors: `try / catch` around `await` (or `.catch()`).
- Running many:

| Function              | Resolves when...            | Rejects when...       |
|-----------------------|-----------------------------|-----------------------|
| `Promise.all`         | all succeed                 | any fails             |
| `Promise.allSettled`  | all finish (never rejects)  | -                     |
| `Promise.race`        | first one settles           | first one fails       |
| `Promise.any`         | first success               | all fail              |

- `await` in a loop = **sequential**. `Promise.all` = **parallel**.
- **Top-level `await`** works in ES modules.
- Order: sync code → microtasks (promise callbacks) → timers.
- `AbortController` lets you cancel work (`fetch` supports it).

## Example

```ts
async function load(): Promise<User[]> {
  const [a, b] = await Promise.all([fetchUser(1), fetchUser(2)]);
  return [a, b];
}
```

## Run it

```bash
npm run lesson 31_promises_async_await
```

## Try it yourself

- Write `withTimeout<T>(p: Promise<T>, ms: number): Promise<T>`.
- Write `retry(fn, times)` that retries a failing async function.
- Forget an `await` before `fetchUser(1)` and print it. What do you see?
