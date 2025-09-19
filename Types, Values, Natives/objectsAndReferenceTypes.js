// JavaScript Types, Natives, and Values Examples

// --- Objects and Reference Types ---
let objA = { value: 10 };
let objB = objA;         // reference assignment
objB.value = 20;
console.log(objA.value); // 20 (same reference)

let primA = 10;
let primB = primA;       // value assignment
primB = 20;
console.log(primA);      // 10 (independent copy)


// --- Functions as Objects ---
function add(a, b) {
  return a + b;
}
add.description = "This function adds two numbers";

console.log(add(3, 4)); // 7
console.log(add.description); // "This function adds two numbers"
