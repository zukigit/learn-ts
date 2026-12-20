// Named exports: export as many things as you like.
export const PI = 3.14159;

export function add(a: number, b: number): number {
  return a + b;
}

export function circleArea(r: number): number {
  return PI * r * r;
}

// Not exported = private to this file.
function secretHelper() {
  return "you can't import me";
}
secretHelper();
