// 02-identifiers.js
// Examples of JavaScript identifiers

// Example 1: Valid identifiers
console.log("Example 1: Valid identifiers");
let myVariable = "valid";
let _privateVar = "underscore";
let $dollarVar = "dollar";
let camelCase = "camel";
let PascalCase = "pascal";
console.log(myVariable, _privateVar, $dollarVar, camelCase, PascalCase);

// Example 2: Invalid identifiers (starting with number)
// This would cause syntax error if uncommented:
// let 1invalid = "error";

// Using eval to demonstrate invalid (but don't do this in real code)
try {
    eval("let 1invalid = 'error';");
} catch (e) {
    console.log("Example 2: Invalid identifier starting with number - Error:", e.message);
}

// Example 3: Reserved words as identifiers
// Invalid: let if = "reserved";
// let for = "reserved";
try {
    eval("let if = 'reserved';");
} catch (e) {
    console.log("Example 3: Reserved word 'if' as identifier - Error:", e.message);
}

// Example 4: Case sensitivity
console.log("\nExample 4: Case sensitivity");
let myvar = "lowercase";
let myVar = "mixed";
let MYVAR = "uppercase";
console.log(myvar, myVar, MYVAR); // All different

// Example 5: Unicode identifiers (some may not be supported in all environments)
console.log("\nExample 5: Unicode identifiers");
let π = 3.14159;
let 你好 = "hello in Chinese";
// let 🚀 = "rocket"; // Emoji may not be supported in some JS engines
console.log(π, 你好);