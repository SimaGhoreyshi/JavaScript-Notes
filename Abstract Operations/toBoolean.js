// JavaScript : Abstract Operation Examples

// --- ToBoolean ---
console.log(Boolean(false));        // false
console.log(Boolean(undefined));    // false
console.log(Boolean(null));         // false
console.log(Boolean(+0));           // false
console.log(Boolean(-0));           // false
console.log(Boolean(0));            // false
console.log(Boolean(NaN));          // false
console.log(Boolean(""));           // false
console.log(Boolean(document.all)); // false

console.log(Boolean("0"));          // true (non-empty string)
console.log(Boolean("false"));      // true (non-empty string)
console.log(Boolean([]));           // true (empty array is truthy)
console.log(Boolean({}));           // true (empty object is truthy)
