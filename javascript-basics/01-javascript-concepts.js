// 01-javascript-concepts.js
// Examples of basic JavaScript concepts

// Example 1: Variables (var, let, const)
console.log("Example 1: Variables");
var oldVar = "var";
let modernVar = "let";
const constantVar = "const";
console.log(oldVar, modernVar, constantVar);

// Example 2: Data Types
console.log("\nExample 2: Data Types");
let stringType = "Hello";
let numberType = 42;
let booleanType = true;
let objectType = { key: "value" };
let arrayType = [1, 2, 3];
console.log(typeof stringType, typeof numberType, typeof booleanType, typeof objectType, typeof arrayType);

// Example 3: Functions
console.log("\nExample 3: Functions");
function declaredFunction() {
    return "Declared function";
}
const expressedFunction = function() {
    return "Expressed function";
};
console.log(declaredFunction(), expressedFunction());

// Example 4: Arrays and Objects
console.log("\nExample 4: Arrays and Objects");
let myArray = [1, "two", true];
let myObject = { name: "John", age: 30 };
console.log(myArray[1], myObject.name);

// Example 5: Control Structures
console.log("\nExample 5: Control Structures");
let num = 5;
if (num > 0) {
    console.log("Positive number");
}
for (let i = 0; i < 3; i++) {
    console.log("Loop iteration:", i);
}