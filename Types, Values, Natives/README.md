# JavaScript : Types, Natives and Values

### Table of Contents  
- [Types](#types)
- [Primitive Types vs. Reference Types](#primitive-types-vs-reference-types)
- [typeof](#typeof)
- [Natives](#natives)
- [Boxing](#boxing)
- [Unboxing](#unboxing)
- [Number](#number)
- [Array](#array)
- [String](#string)

## Types
JavaScript is a dynamically typed language, meaning that types are associated with values, not variables.  
These types are sub-classified into two groups:  

1. **ECMAScript language (built-in) types** - types that programmers interact with directly:  
   • undefined   • boolean   • number   • string  
   • null        • object    • bigint   • symbol  

2. **Specification types** - are not directly accessible to programmers. They are used internally by the JavaScript engine to define and explain the behavior of JavaScript:  
   • PropertyDescriptor   • LexicalEnvironment  
   • Reference            • List  
   • PropertyIdentifier   • EnvironmentRecord  
   • Completion  

---

## Primitive Types vs. Reference Types
Built-in types are categorized into two categories:  

### Primitive vs Reference Types

| Feature | Primitive Types | Reference Types (objects) |
|---------|-----------------|----------------------------|
| Types | undefined - null - boolean - number - bigint - string - symbol | object - array - function - built-in |
| Size in memory | Have fixed size in memory | Have flexible size in memory |
| Storage | Value is stored directly in the variable’s memory location | Variable holds a reference to the actual value |
| Mutability | Are immutable (cannot be changed in-place, and to change them a new value is created and replaced with the previous value) | Are mutable (can be changed in-place) |
| Comparison | Are compared by value | Are compared by reference |
| Passing | Are passed by value | Are passed by reference |
| Properties / Methods | Do not have properties or methods | Have properties and methods |
| Extra Note | — | Functions are technically callable objects |




---

## typeof
`typeof` operator checks the type of a value, not the variable.  
It returns a string for each of built-in types:  

```js
typeof undefined; // "undefined"
typeof true; // "boolean"
typeof 23; // "number"
typeof 1n; // "bigint"
typeof "23"; // "string"
typeof Symbol(); // "symbol"
typeof function() {} // "function"
typeof [1, 2, 3]; // "object"
typeof { foo: 23 }; // "object"
typeof null; // "object" // null is a primitive, meaning "absence of object"
```

For undeclared variables (not defined in the code), it safely returns `"undefined"`:

```js
foo; // ReferenceError: foo is not defined
typeof foo; // "undefined"
```

---

## Natives
Natives are built-in constructors and functions provided by the language specification, offering core functionality for creating and manipulating values.  
- Some important and commonly used natives in JavaScript are:  

   - String() 
   - Boolean()
   - Number()
   - Object()  
   - Array() 
   - RegExp() 
   - Function() 
   - Error()  
   - Date()  
   - Symbol()  


- Calling with `new` creates an object wrapper:  
```js
new Number("42"); // Number {42}
```

- Calling without `new` performs type conversion:  
```js
Boolean(0); // false
```

- For creating a date or an error we have to use their natives in a constructor call, because there’s no literal form for them.  
```js
const now = new Date();
```

---

## Boxing
Primitive values don’t actually have properties or functions, so to access properties and functions related to their type, the JavaScript engine implicitly **boxes** (or wraps) them in their corresponding object form.  
That’s how we can use `"foo".length`.  

It’s more optimized and safe to use the literal form of primitives and not to use the constructor call to build the object form of values (unless it’s absolutely necessary), and leave boxing the values to the engine to do it whenever it is needed.

```js
// pitfall :
const condition = new Boolean(false);
if (!condition) {
  console.log("hello world!");
}
// the statement inside the if block never runs
// because we made an object, and objects are truthy
```

---

## Unboxing
To access the primitive value stored inside its corresponding object form, we can use `.valueOf()` method. Unboxing can also happen implicitly.

```js
let boxedStr = new String("foo");
let unboxedStr = boxedStr + ""; // implicitly unboxed
boxedStr.valueOf(); // "foo"
unboxedStr; // "foo"
typeof boxedStr; // "object"
typeof unboxedStr; // "string"

let boxedNum = new Number(126);
let unboxedNum = boxedNum + 4; // implicitly unboxed
boxedNum.valueOf(); // 126
unboxedNum; // 130
typeof boxedNum; // "object"
typeof unboxedNum; // "number"
```

---

## Number
JavaScript numbers are implemented based on 64-bit binary format of IEEE754 standard, and number type includes all integer and fractional numbers in range of ±2−1074 to 2+1024.  

By default numbers are considered to be decimal (base-10), but JavaScript also supports binary (base-2), octal (base-8), and hexadecimal (base-16) numbers.

```js
0b1111110; // binary for 126
0o176;     // octal for 126
0x7E;      // hexadecimal for 126
```

Very large or very small numbers are outputted in exponential form.

```js
let veryLarge = 200000000000000000000; // 2e+20
veryLarge * veryLarge; // 4e+40

let verySmall = 1 / veryLarge;
verySmall; // 5e-21
```

---

## Array
- Each array slot can contain any type of value.  
- There’s no need for pre-sizing the array.  
- Arrays are naturally numerically indexed, but since they are sub-type of object, they can also have string keys just like normal objects (not recommended), and these kind of slots are not counted in the length of the array, unless the key can be coerced to a valid non-negative integer < 2³²−1 and in that case it will be considered as a normal numerical index.  

```js
let foo = [];
foo[0] = 1;
foo["bar"] = 6;
foo.bar; // 6
foo["bar"]; // 6
foo.length; // 1
foo["1"] = "abc";
foo; // [ 1, "abc" ]
foo.length; // 2
```

- If there’s an empty slot in the array, it may seem like it holds an undefined value, but it may not behave like it is explicitly set to undefined.

```js
const spareArray = new Array(3);
const undefinedValues = [undefined, undefined, undefined];
spareArray; // [empty × 3] (depends on the browser)
undefinedValues; // [undefined, undefined, undefined]
spareArray.length; // 3
undefinedValues.length; // 3
spareArray.join("-"); // "--"
undefinedValues.join("-"); // "--"
spareArray.map((value, index) => index); // [empty × 3] (depends on the browser)
undefinedValues.map((value, index) => index); // [0,1,2]
```

---

## String
In JavaScript, strings are not arrays of characters, even though they have some similar built-in functions and properties that arrays have, such as `length`, `indexOf()`, `concat()`, and the characters can be accessed by their index.  
But strings are immutable and can not be manipulated in-place.

```js
const helloStr = "Hello ";
const greetingStr = helloStr.concat("World!");

helloStr.length; // 6
greetingStr.length; // 12

greetingStr.indexOf('W'); // 6

console.log(greetingStr); // Hello World!
```

The trick to use other array built-in functions on a string is to:  
1. Use the `split("")` function on the string to receive an array  
2. Use any array built-in function that we need  
3. At the end use `join("")` function to get back a string value.  

```js
const greeting = "Hello World!";
const revesedGreeting = greeting.split("").reverse().join("");

console.log(greeting); // Hello World!
console.log(revesedGreeting); // !dlroW olleH
```
