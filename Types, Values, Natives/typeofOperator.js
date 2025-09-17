// JavaScript Types, Natives, and Values Examples

// --- typeof ---
console.log(typeof undefined); // "undefined"
console.log(typeof true); // "boolean"
console.log(typeof 23); // "number"
console.log(typeof 1n); // "bigint"
console.log(typeof "23"); // "string"
console.log(typeof Symbol()); // "symbol"
console.log(typeof function () {}); // "function"
console.log(typeof [1, 2, 3]); // "object"
console.log(typeof { foo: 23 }); // "object"
console.log(typeof null); // "object" (special case)

try {
  console.log(foo); // ReferenceError
} catch (e) {
  console.log("foo is not defined");
}
console.log(typeof foo); // "undefined"
