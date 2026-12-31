// singleton

// object literals

const mysym = Symbol("key1")

const jsuser = {
    name : "kartik",
    "full name" : "kartik khurana",  // this key cannot be written after dot(.)
    [mysym] : "mykey1",
    age : 20,
    location : "delhi",
    email: "kk@email.com",
    isloggedin : false,
    lastlogindays : ["monday","friday"]
}

console.log(jsuser.email)
// console.log(jssuer[email]) // email is taken as string
// console.log(jsuser["email"])
// console.log(jsuser["full name"])
// console.log(jsuser[mysym])
// console.log(typeof(jsuser[mysym]))
// console.log(typeof (jsuser.mysym))
// console.log(typeof mysym)


jsuser.email = "kk@example.com"
// Object.freeze(jsuser)
jsuser.email = "sk@email.com"
// console.log(jsuser);

jsuser.greeting = function(){
    console.log("hello js user");
}

jsuser.greetingone = function(){
    console.log(`hello js user,${this.location}`)
}

// console.log(jsuser.greeting)
// console.log(jsuser.greeting())

console.log(jsuser.greeting());
console.log(jsuser.greetingone());
