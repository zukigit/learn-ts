// Ambient declarations for things that exist globally at runtime.
declare global {
  // A global variable set somewhere else (e.g. by a bundler or a <script> tag).
  var APP_NAME: string;

  // Add a method to a built-in type (augmentation).
  interface Array<T> {
    last(): T | undefined;
  }
}

// This file must be a module for `declare global` to work.
export {};
