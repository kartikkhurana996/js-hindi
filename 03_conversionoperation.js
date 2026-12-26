let score = "kk"
console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score);
console.log(typeof valueInNumber);
console.log(valueInNumber);

// "33" => 33
// "33abc" => NaN
// true => 1, false => 0


let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

// 1 => true, 0 => false
// "" => false, "kartik" => true

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);

// *****************Operations in JS*****************

let value = 3
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2/2);
// console.log(2**3); // 2^3 => 2*2*2
// console.log(4%2); // remainder

let str1 = "Hello"
let str2 = "Kartik"
let str3 = str1 + str2
// console.log(str3)

// console.log("1" + 2) // 12
// console.log(1 + "2") // 12
// console.log("1" + 2 + 2) // 122
// console.log(1 + 2 + "2") // 32

// console.log(+true)
// console.log(+false)

// console.log(+"") // 0
// console.log(+"kartik") // NaN


let gameCounter = 100
gameCounter++ // gameCounter = gameCounter + 1
console.log(gameCounter);

gameCounter-- // gameCounter = gameCounter - 1
console.log(gameCounter);

console.log(++gameCounter); // gameCounter = gameCounter + 1
console.log(--gameCounter); // gameCounter = gameCounter - 1

