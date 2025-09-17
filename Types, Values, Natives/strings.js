// JavaScript Types, Natives, and Values Examples

// --- Strings ---
const helloStr = "Hello ";
const greetingStr = helloStr.concat("World!");
console.log(greetingStr); // Hello World!

const greeting = "Hello World!";
const reversedGreeting = greeting.split("").reverse().join("");
console.log(reversedGreeting); // !dlroW olleH

// Bonus: Palindrome check
function isPalindrome(str) {
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized === normalized.split("").reverse().join("");
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("Hello"));   // false
