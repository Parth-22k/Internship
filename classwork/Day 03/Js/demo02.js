let n1

// Template String
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // undefined

n1 = 50
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // number

n1 = "javascript"
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // string

n1 = false
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // boolean

n1 = null
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // object

console.log(`Division - ${50 / 0}`) // Infinity
console.log(`Multiplication - ${50 * "javascript"}`) // NaN