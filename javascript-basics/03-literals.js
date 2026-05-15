// 03-literals.js
// Examples of JavaScript literals

// Example 1: String literals
console.log("Example 1: String literals");
let singleQuote = 'Hello';
let doubleQuote = "World";
let templateLiteral = `Hello ${doubleQuote}`;
console.log(singleQuote, doubleQuote, templateLiteral);

// Example 2: Number literals
console.log("\nExample 2: Number literals");
let decimal = 42;
let float = 3.14;
let hex = 0xFF; // 255
let octal = 0o77; // 63
let binary = 0b1010; // 10
let scientific = 1e5; // 100000
console.log(decimal, float, hex, octal, binary, scientific);

// Example 3: Boolean literals
console.log("\nExample 3: Boolean literals");
let trueLiteral = true;
let falseLiteral = false;
console.log(trueLiteral, falseLiteral);

// Example 4: Null and Undefined literals
console.log("\nExample 4: Null and Undefined literals");
let nullLiteral = null;
let undefinedLiteral = undefined;
console.log(nullLiteral, undefinedLiteral);

// Example 5: Array and Object literals
console.log("\nExample 5: Array and Object literals");
let arrayLiteral = [1, "two", true, null];
let objectLiteral = { key: "value", num: 123, arr: [1,2,3] };
console.log(arrayLiteral, objectLiteral);

// Bonus: BigInt and Symbol literals (though not strictly literals in some definitions)
let bigIntLiteral = 123n;
let symbolLiteral = Symbol("unique");
console.log(bigIntLiteral, symbolLiteral);