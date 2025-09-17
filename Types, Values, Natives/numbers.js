// JavaScript Types, Natives, and Values Examples

// --- Numbers ---
let dec = 126;
let bin = 0b1111110; // binary
let oct = 0o176;     // octal
let hex = 0x7E;      // hexadecimal

console.log(dec, bin, oct, hex); // 126 126 126 126

let veryLarge = 2e20;
console.log(veryLarge * veryLarge); // 4e+40

let verySmall = 1 / veryLarge;
console.log(verySmall); // 5e-21
