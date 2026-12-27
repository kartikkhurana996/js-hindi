// Primitive Data Types
// 1. Number
// 2. String
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol (ES6)
// 7. BigInt

const id = Symbol("112")
const anotherId = Symbol("112")

console.log(id === anotherId) // false because symbols are unique

// Reference Data Types(non-primitive data types)
// 1. Object
// 2. Array
// 3. Function

const heroes= ["shaktiman", "naagraj", "doga"];

let myobject = {
    name: "Kartik",
    age: 20,
    isLoggedIn: false
}


function myfunction(){
    console.log("Hello World");
}

console.log(typeof myfunction) // function
console.log(typeof heroes) // object
console.log(typeof myobject) // object

// *****************

// Stack (Primitive), Heap (Non primitive)

let myyoutubechannel = "Codevolution" // stored in stack
let anothername = myyoutubechannel
anothername = "chaicode"
console.log(myyoutubechannel) // Codevolution

console.log(anothername) // chaicode


let userone = {
    email : "kk@gmail.com",          // stored in heap
    upi : "user@ybl"
}

let usertwo = userone
usertwo.email = "hites@email.com"

console.log(userone.email) // hites@email.com
console.log(usertwo.email) // hites@email.com