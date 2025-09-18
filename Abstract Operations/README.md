# JavaScript : Abstract Operations  

### Table of Contents  
- [Abstract Operations](#abstract-operations)  
- [ToPrimitive](#toprimitive)  
- [ToString](#tostring)  
- [ToNumber](#tonumber)  
- [ToBoolean](#toboolean)  

## Abstract Operations
Abstract operations are conceptual operations defined by the language specifications to describe how certain JavaScript features behave.  

Some of them are:  
- ToPrimitive  
- ToString  
- ToNumber  
- ToBoolean  

---

## ToPrimitive  

Converts an object to a non-object (number or string) when needed.  
If the value has a `valueOf()` method that returns a primitive, it is used.  
Otherwise, the `toString()` method is called on the value.  
If neither returned a primitive value, a TypeError is thrown, indicating that the conversion is not possible.  

### ToPrimitive Hint  

The hint is an abstract concept that tells JavaScript whether to prefer a number or a string when converting an object to a primitive.  
And JavaScript internally decides whether try `valueOf()` or `toString()` first based on the operation being performed.  

- Arithmetic operations → number hint  
- String operations → string hint  

```js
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
```

---

## ToString  

Converts any value to its string representation.  

- null → "null"  
- undefined → "undefined"  
- true → "true"  
- false → "false"  
- symbol → TypeError is thrown.  
- Very large or very small numbers → their exponential form.  

```js
let largeNum = 20000000000000000000000;
console.log(String(largeNum)); // "2e+22"
```

For an object:  

1. If it has a `toString()` method that returns a primitive, it is used.  

```js
const obj = {
  toString() { return 42; }
};
console.log(String(obj)); // "42"
```

2. Otherwise, JavaScript calls the default `Object.prototype.toString()`  

```js
let obj = {a : 23};
console.log(String(obj)); // '[object Object]'
```

For arrays, the rules are similar to those for objects.  
Array’s default `toString()` method concatenates all elements with commas, converting null and undefined to empty strings.  

```js
let someArray = [1,undefined,3,null,5];
console.log(String(someArray)); // "1,,3,,5"
```

---

## ToNumber  

Converts any value to a number (integer, floating-point, or NaN).  

- null → 0  
- undefined → NaN  
- true → 1  
- false → 0  
- symbol or BigInt → TypeError is thrown.  

For strings, the following rules are applied:  

1. If it represents a valid numeric literal, it’s converted to the corresponding numeric value.  
2. If it is empty or contains only whitespace characters, it’s converted to 0.  
3. If it cannot be parsed as a valid numeric literal, it’s converted to NaN.  

For objects the following rules are applied:  

First its `valueOf()` function is called:  
1. If the result is a primitive, then ToNumber is applied to the result.  

```js
let obj1 = {
    valueOf: () => { return "12" }
}
console.log(Number(obj1)); // 12
```

  2. If the result is not a primitive, the object’s `toString()` function is called (it will fall into one of the ToString abstract operation rules) and then ToNumber is applied to the result.  

```js
let obj2 = {
    toString: () => { return "12" }
}
console.log(Number(obj2)); // 12
```

For arrays, similar rules to objects are applied.  
Its default `valueOf()` function returns the array itself, so it is then converted to a string.  
Then ToNumber is applied to the result.  

```js
let array1 = [1,2];
console.log(Number(array1));
// step 1: '1,2' -> step2: NaN

let array2 = [12];
console.log(Number(array2)); // 12
```

---

## ToBoolean  

This abstract operation is responsible for converting its argument to a value of type boolean.  
Below is the list of all the falsy values in JavaScript:  

- false  
- undefined  
- null  
- +0  
- -0  
- 0  
- NaN  
- "" (empty string)  
- document.all  

Anything other than these, is considered truthy.  

```js
Boolean(false)        // false
Boolean(undefined)    // false
Boolean(null)         // false
Boolean(+0)           // false
Boolean(-0)           // false
Boolean(0)            // false
Boolean(NaN)          // false
Boolean("")           // false
Boolean(document.all) // false

Boolean("0")     // true (non-empty string)
Boolean("false") // true (non-empty string)
Boolean([])      // true (empty array is truthy)
Boolean({})      // true (empty object is truthy)
```