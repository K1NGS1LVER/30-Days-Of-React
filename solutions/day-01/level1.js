const factorial = (n) => {
  if (n < 0) {
    console.log("factorial cant be found for numbers less than 0");
    return;
  }
  if (n === 1) return 1;
  return n * factorial(n - 1);
};

let pp = factorial(5);
console.log(pp);
