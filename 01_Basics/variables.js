const accountId = 1536632
let accountEmail = "abc@gmail.com"
var accPassword = "1256263"
accountCity = "Kolkata"
let accountState;

// accountId = 25623               // error - TypeError: Assignment to constant variable.
console.log(accountId);      

accountEmail = "hchc@gmail.com"
accPassword = "65566"
accountCity = "Patiala"

// to print all the variables in one go
console.table([accountId , accountEmail , accPassword , accountCity , accountState])