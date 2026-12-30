// arrays

const myArr = [0,1,2,3,4,5]
const heroes = ['spiderman', 'ironman', 'thor', 'hulk']
const myar = new Array(1,2,3,4)
// console.log(myArr[3]); // 3

// console.log(myArr.length); // 6

// Arrays methods

// push() - add element at the end of array
myArr.push(6)
myArr.push(9)
console.log(myArr); // [0, 1, 2, 3, 4, 5, 6, 9]

// pop() - remove element from the end of array
myArr.pop()
console.log(myArr); // [0, 1, 2, 3, 4, 5, 6]

// unshift() - add element at the start of array
myArr.unshift(-1)
console.log(myArr); // [-1, 0, 1, 2, 3, 4, 5, 6]

// shift() - remove element from the start of array
myArr.shift()
console.log(myArr); // [0, 1, 2, 3, 4, 5, 6]

// indexOf() - find index of an element in array
console.log(myArr.indexOf(9)); // -1

// includes() - check if an element is present in array
console.log(myArr.includes(3)); // true
console.log(myArr.includes(10)); // false

const arr = myArr.join()
console.log(arr)    
console.log(myArr)
console.log(typeof(arr))

// slice 

const a1 = myArr.slice(1,3)
console.log(a1)

const a2 = myArr.splice(1,3)
console.log(a2)

