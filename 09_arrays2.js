let marvel = ["irnman","hulk","spiderman"]
let dcheroes = ["batman","thor","flash"]

// marvel.push(dcheroes)

// console.log(marvel)
    
// console.log(marvel[1])

const allheroes = marvel.concat(dcheroes)
console.log(allheroes)

const newheroes = [...marvel,...dcheroes]
console.log(newheroes)

const another_arr = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_arr = another_arr.flat(Infinity)
console.log(real_arr)

console.log(Array.isArray("kartik"))
console.log(Array.from("kartik"))
console.log(Array.from({name:  "kartik"}))

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3))
