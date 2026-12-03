// חלק א
// א1
function square(n) {
  return n * n;
}
console.log(square(5));

// א2
function greet(name, greeting = "שלום") {
  return `${greeting} ${name}`;
}
console.log(greet("דנה"));
console.log(greet("דנה", "בוקר טוב"));