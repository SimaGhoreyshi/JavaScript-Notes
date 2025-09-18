// JavaScript : Abstract Operation Examples

// --- ToPrimitive ---
const myObj = {
  value: 42,

  valueOf() {
    console.log("valueOf called");
    return this.value;
  },

  toString() {
    console.log("toString called");
    return "42";
  }
};

console.log(myObj + 8);  
// "valueOf called"
// 50  (42 + 8 = 50)

console.log(myObj + " apples");  
// "toString called"
// "42 apples"  (string concatenation)
