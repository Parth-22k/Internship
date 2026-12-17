function f1(n1, n2) {
  console.log("Executing f1(n1,n2) with 2 arguments")
}

function f1(n1) {
  console.log("Executing f1(n1) with 1 argument")
}

// JS does not support function overloading

f1(50)
f1(60, 70)