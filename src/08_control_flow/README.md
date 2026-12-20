# 08 - Control Flow

Making decisions and repeating things.

## Key ideas

- `if / else if / else` and the ternary `cond ? a : b`.
- Always use `===` and `!==`. Avoid `==` (it converts types in strange ways).
- `switch` - remember `break`, or execution "falls through" to the next case.
- Loops:
  - `for (let i = 0; i < n; i++)` - classic counter
  - `for (const x of array)` - loop over **values** (use this most)
  - `for (const key in object)` - loop over **keys** of an object
  - `while` / `do...while`
- `break` exits a loop, `continue` skips to the next round.
- **Falsy** values: `false`, `0`, `""`, `null`, `undefined`, `NaN`.
  Everything else is truthy.

## Example

```ts
for (const fruit of ["apple", "banana"]) {
  if (fruit === "banana") continue;
  console.log(fruit);
}
```

## Run it

```bash
npm run lesson 08_control_flow
```

## Try it yourself

- Write FizzBuzz for 1 to 20.
- Use `for...of` on a string. What do you get?
