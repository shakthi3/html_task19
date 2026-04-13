// Write a function to add two numbers.
let a;
let b;
function add(a, b) {
  console.log(a + b);
}
add(23, 46);

// Write a function expression to multiply two numbers.

let mul = function (a, b) {
  return a * b;
};
console.log(mul(43, 2));

// Write an arrow function to subtract two numbers.
let sub = (a, b) => console.log(a - b);
sub(32, 12);

// Write a function with parameters and return a value.
let s;
let r;
function par(s, r) {
  return s + r;
}
console.log(par(33, 73));

// Demonstrate global vs local scope.

// GLOBAL SCOPE - Variable declared outside any function → accessible everywhere

let nam = "Meena"; // global scope

function showName() {
  let a = 1; //local scpe
  console.log(nam); // Global scope value accessible in local scope
}

showName();
console.log(nam); // Global scope
console.log(a); //local scope value is not accessible in global scope
