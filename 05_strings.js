const name = "kartik"
const repcount = 14
// console.log(name + " has done " + repcount + " repetitions.") // kartik has done 14 repetitions.

console.log(`hello my name is ${name} and my repo count is ${repcount}`) // hello my name is kartik and my repo count is 14


const gamename = new String("Call o-f Duty")

// console.log(gamename) // [String: 'Call of Duty']
// console.log(gamename.toUpperCase()) // CALL OF DUTY
// console.log(gamename.toLowerCase()) // call of duty
// console.log(gamename[3]) // l

// console.log(gamename.__proto__) // String {"", constructor: ƒ, anchor: ƒ, big: ƒ, blink: ƒ, bold: ƒ, …}

// console.log(gamename.length) // 13

// console.log(gamename.charAt(3)) // l

// console.log(gamename.charCodeAt(3)) // 108

// console.log(gamename.indexOf("o")) // 5

// console.log(gamename.indexOf("Duty")) // 9

// const newstring = gamename.substring(0,4)
// console.log(newstring) // Call

const anotherstring = gamename.slice(-5,4)
console.log(anotherstring) // all


const newstringOne = "   kartik   "
// console.log(newstringOne);
// console.log(newstringOne.trim());

const url = "https://www.youtube.com/watch?v=5qap5aO4i9A"
console.log(url.replace("?v","23"))

console.log(url.includes("tatti")) // false

console.log(gamename.split("-")) // [ 'Call o', 'f Duty' ]

const str1 = "kartik"
const str2 = "khurana"

console.log(str1.concat(" ",str2)) // kartik khurana