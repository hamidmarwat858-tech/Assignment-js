let age = 20;
let fee = true;

console.log(age >= 18 && fee);

//OR (||)
let email = false;
let phone = true;

console.log(email || phone);

//NOT (!)
let block = false;

console.log(!block);

let login = true;
let member = false;
let code = true;

console.log(login && (member || code));

age = 16;
fee = true;
console.log(age >= 18 && fee);

email = false;
phone = false;
console.log(email || phone);

block = true;
console.log(!block);

login = false;
member = true;
code = true;
console.log(login && (member || code));
