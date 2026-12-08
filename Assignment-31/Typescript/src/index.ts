//We don't need to explicitly define the type in const , it takes the type by default
const name = "Ashmit"
console.log(name)

function greet(firstName:string){
    console.log(`Hello ${firstName}`);   
}
greet("Ashmit");

//here function add type is by default based on parameter and we can also explicitly define types of function
function add(a:number , b:number):number{
    return a+b;
}
console.log(add(5,7));

function isLegal(age:number):boolean{
    return age>=18;
}
console.log(isLegal(19));


const user = {
	firstName: "harkirat",
	lastName: "singh",
	email: "email@gmail.com",
    age : 21
}

console.log(user);

//==========================================================

//Interface
interface User {
	firstName: string;
	lastName: string;
	email: string;
	age: number;
}

function issLegal(user:User):boolean{
    return user.age>=18
}
console.log(issLegal(user));


interface Users {
	name: string;
	age: number;
}
function sumOfAge(user1: Users, user2: Users) {
	return user1.age + user2.age;
};

// Example usage
const result = sumOfAge({
	name: "harkirat",
	age: 20
}, {
	name: "raman",
	age: 21
});
console.log(result); // Output: 41