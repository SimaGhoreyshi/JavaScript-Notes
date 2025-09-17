// JavaScript Types, Natives, and Values Examples

// --- Arrays ---
let foo = [];
foo[0] = 1;
foo["bar"] = 6;
foo["1"] = "abc";
console.log(foo); // [1, "abc", bar: 6]
console.log(foo.length); // 2

// Empty slots vs undefined
const spareArray = new Array(3);
const undefinedValues = [undefined, undefined, undefined];
console.log(spareArray); // [ <3 empty items> ]
console.log(undefinedValues); // [undefined, undefined, undefined]
console.log(spareArray.map((v, i) => i)); // [ <3 empty items> ]
console.log(undefinedValues.map((v, i) => i)); // [0, 1, 2]
