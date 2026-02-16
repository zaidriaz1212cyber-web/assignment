// 011  
function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sumAll(5, 10, 15));

// 02
function findMax(...numbers) {
  return Math.max(...numbers);
}

console.log(findMax(3, 9, 1, 20, 7));

// 03
function greetUsers(message, ...names) {
  return `${message}: ${names.join(", ")}`;
}

console.log(greetUsers("Hello", "Ali", "Ahmed", "Sara"));

// 04
let arr1 = [10, 20, 30, 40, 50];

let [first, second, ...rest] = arr1;

console.log(first);
console.log(second);
console.log(rest);

// 05
let student = {
  name: "Ali",
  age: 20,
  class: "JS",
  city: "Karachi"
};

let { name, ...rest2 } = student;

console.log(name);
console.log(rest);

// 06
let obj = {name:"Ali", age:20};

let updated = {...obj, age:25};

console.log(updated);
// 07
let user = {
  name:"Ali",
  address:{city:"Karachi"}
};

let copy = {...user};

copy.address.city = "Lahore";

console.log(user.address.city);

// 08
let nums = [1,2,2,3,4,4,5];

let unique = [...new Set(nums)];

console.log(unique);

// 09

let arr = [1,2,3];

let reversed = [...arr].reverse();

console.log(arr);
console.log(reversed);

// 10

function combineData(obj1,obj2){
  return {...obj1,...obj2};
}

let a = {name:"Ali",age:20};
let b = {age:30,city:"Karachi"};

console.log(combineData(a,b));





