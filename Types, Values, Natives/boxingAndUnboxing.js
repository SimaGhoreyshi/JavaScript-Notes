// JavaScript Types, Natives, and Values Examples

// --- Boxing & Unboxing ---
let str = "foo";
console.log(str.length); // 3 (engine boxes primitive string to String object)

let boxedNum = new Number(126);
console.log(typeof boxedNum); // "object"
console.log(boxedNum.valueOf()); // 126

let unboxedNum = boxedNum + 4; // implicit unboxing
console.log(unboxedNum); // 130
