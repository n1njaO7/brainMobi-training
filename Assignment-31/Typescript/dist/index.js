"use strict";
// //We don't need to explicitly define the type in const , it takes the type by default
// const name = "Ashmit"
// console.log(name)
Object.defineProperty(exports, "__esModule", { value: true });
function sumOfAge(user1, user2) {
    return user1.age + user2.age;
}
;
// Example usage
const result = sumOfAge({
    name: "harkirat",
    age: 20
}, {
    name: "raman",
    age: 21
});
console.log(result); // Output: 9
//# sourceMappingURL=index.js.map