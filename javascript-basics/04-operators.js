// 04-operators.js
// Examples of JavaScript operators

// Example 1: Arithmetic operators
console.log("Example 1: Arithmetic operators");
let a = 10, b = 3;
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponentiation:", a ** b);

// Example 2: Comparison operators
console.log("\nExample 2: Comparison operators");
console.log("Equal (==):", a == "10"); // true (type coercion)
console.log("Strict equal (===):", a === "10"); // false
console.log("Not equal (!=):", a != "10"); // false
console.log("Strict not equal (!==):", a !== "10"); // true
console.log("Greater than:", a > b);
console.log("Less than or equal:", a <= b);

// Example 3: Logical operators
console.log("\nExample 3: Logical operators");
let x = true, y = false;
console.log("AND (&&):", x && y); // false
console.log("OR (||):", x || y); // true
console.log("NOT (!):", !x); // false

// Example 4: Assignment operators
console.log("\nExample 4: Assignment operators");
let c = 5;
c += 2; // c = c + 2
console.log("Add assign (+=):", c);
c *= 3; // c = c * 3
console.log("Multiply assign (*=):", c);
c %= 4; // c = c % 4
console.log("Modulus assign (%=):", c);

// Example 5: Other operators (Ternary, typeof, etc.)
console.log("\nExample 5: Other operators");
let age = 18;
let canVote = age >= 18 ? "Yes" : "No";
console.log("Ternary operator:", canVote);
console.log("Typeof operator:", typeof a, typeof x);
console.log("Instanceof operator:", [] instanceof Array); // true