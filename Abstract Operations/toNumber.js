// JavaScript : Abstract Operation Examples

// --- ToNumber ---
let obj3 = {
    valueOf: () => { return "12" }
}
console.log(Number(obj3));      // 12

let obj4 = {
    toString: () => { return "12" }
}
console.log(Number(obj4));      // 12

let array1 = [1,2];
console.log(Number(array1));    // step 1: '1,2' -> step2: NaN

let array2 = [12];
console.log(Number(array2));    // 12
