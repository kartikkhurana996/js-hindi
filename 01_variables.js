const accountId = 12345
let accountEmail = "kartik@example.com"
var accountPassword = "11345"
accountCity = "New Delhi"
let accountState;

// accountId = 2  not allowed because accountId is a constant
accountEmail = "kartik@newdomain.com"
accountPassword = "newpassword"
accountCity = "Mumbai"

console.table([accountId, accountEmail, accountPassword, accountCity,accountState])

/*
* This is a multi-line comment
prefer not to use var because
of issue in block scope and function scope
*/

console.log(accountId);
