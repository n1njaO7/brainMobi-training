"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//We don't need to explicitly define the type in const , it takes the type by default
const name = "Ashmit";
console.log(name);
function greet(firstName) {
    console.log(`Hello ${firstName}`);
}
greet("Ashmit");
//here function add type is by default based on parameter and we can also explicitly define types of function
function add(a, b) {
    return a + b;
}
console.log(add(5, 7));
function isLegal(age) {
    return age >= 18;
}
console.log(isLegal(19));
const user = {
    firstName: "harkirat",
    lastName: "singh",
    email: "email@gmail.com",
    age: 21
};
console.log(user);
function issLegal(user) {
    return user.age >= 18;
}
console.log(issLegal(user));
//# sourceMappingURL=index.js.map