// Dates
// let myDate = new Date();
// console.log(myDate.toString()); // Current date and time
// console.log(myDate.toDateString()); // Current date
// console.log(myDate.toISOString()); // Current date in ISO format
// console.log(myDate.toLocaleDateString()); // Current date in local format
// console.log(myDate.toLocaleTimeString()); // Current time in local format
// console.log(myDate.toTimeString()); // Current time
// console.log(myDate.toLocaleString()); // Current date and time in local format
// console.log(typeof(myDate)); // object


// let mycreatedDate = new Date(2026,8,13)
// console.log(mycreatedDate.toDateString()); // Sat Sep 13 2026

let myDate2 = new Date("2026-09-09")
console.log(myDate2.toLocaleString()); // 9/9/2026, 12:00:00 AM


let myDate3 = new Date("08-12-2021")
console.log(myDate3.toLocaleString()); // 12/8/2021, 12:00:00 AM


// let mytimestamp = Date.now();
// console.log(mytimestamp); // 1639363200000

// console.log(mytimestamp);
// console.log(myDate3.getTime());

console.log(Math.floor(Date.now()/1000));

let newDate = new Date();
console.log(newDate.getMonth()+1); // 5 (June, months are zero-indexed)
console.log(newDate.getDay()); // 5 (Friday, days are zero-indexed)

