let str = "123";
let result = Number(str) + 7;
console.log(result)


//Q2
let value= 0
if (!value)
{
    console.log("invalid")
}

//Q3
for (let i = 1; i <= 10; i++) {
  if ((i % 2) == 1) 
  console.log(i);
}
//Q4
let arr = [1, 2, 3, 4, 5];

let even = arr.filter(num => num % 2 === 0);

console.log(even); 

//Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr3 = arr1.concat(arr2);

console.log(arr3);

//Q6
let num = 6;
let day;

switch (num) {
  case 1:
    day = "Sunday";
    break;
  case 2:
    day = "Monday";
    break;
  case 3:
    day = "Tuesday";
    break;
  case 4:
    day = "Wednesday";
    break;
  case 5:
    day = "Thursday";
    break;
  case 6:
    day = "Friday";
    break;
  case 7:
    day = "Saturday";
    break;
  default:
    day = "Invalid";
}

console.log(day);

//Q7
let words = ["", "anas", "mona"];

let lengths = words.map(word => word.length);

console.log(lengths); 
//Q8

function div(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
}

console.log(div(15))
//Q9
const square = (num) => num * num;

console.log(square(5));
const result = (num) => num * num;
console.log(result(5));
 

//Q(10)
const Person = ({ name, age }) => `${name} is ${age} years old`;
info = { name: 'John', age: 25 };
console.log(Person(info)); 

//Q(11)
function sum() {
  if (arguments.length < 2) {
    console.log("insert at least 2 numbers");
  } 
    let result = 0
    for (let i = 0; i < arguments.length; i++){
      result += arguments[i];
  }
  return result;
}
console.log(sum(1, 2, 3, 4, 5));


//Q(12)
 function Success() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
async function main() {
  const message = await Success();
  console.log(message);
}
main() 

//Q (13)
function findlargest(arr) {
  return Math.max(...arr);
}

console.log(findlargest([1, 3, 7, 2, 4])); 

//Q(14)
function getKeys(obj) {
  return Object.keys(obj);
}
const person = { name: "John", age: 30 };
console.log(getKeys(person));
 

// (15)
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));
 





