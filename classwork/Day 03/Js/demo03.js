function f1(n1, n2) {
  console.log("Executing f1(n1,n2)")
}

f1(50, 60)
f1(50, 60, 70)
f1(50)
f1()

function f2(value) {
  console.log(`value - ${value} , type of value - ${typeof value}`)
}

f2(25)
f2(45.67)
f2("javascript")
f2("programming", 100)
f2()