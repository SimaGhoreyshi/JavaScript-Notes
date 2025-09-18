// JavaScript : Abstract Operation Examples

// --- ToString ---
let largeNum = 20000000000000000000000;
console.log(String(largeNum));      // "2e+22"

const obj1 = {
  toString() { return 42; }
};
console.log(String(obj1));          // "42"

let obj2 = {a : 23};
console.log(String(obj2));          // '[object Object]'

let someArray = [1,undefined,3,null,5];
console.log(String(someArray));     // "1,,3,,5"