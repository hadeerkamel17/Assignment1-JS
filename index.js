//A. Part 1:
//1.
var str = "123";
var num = Number(str);
console.log(num + 7);
/*----------------------------------------------*/
//2.
function falsy() {
  var value;
  if (value == 0 || value == false || value == "" || value == null) {
    return "Invalid";
  }
}
console.log(falsy(0));
/*----------------------------------------------*/
//3.
for (var i = 1; i < 10; i++) {
  if (i % 2 == 0) {
    continue;
  }
  console.log(i);
}
/*----------------------------------------------*/
//4.
var numbers = [1, 2, 3, 4, 5];
var even = numbers.filter((num) => num % 2 === 0);
console.log(even);
/*----------------------------------------------*/
//5.
const num1 = [1, 2, 3];
const num2 = [4, 5, 6];
const merged = [...num1, ...num2];
console.log(merged);
/*----------------------------------------------*/
//6.
function getDay(dayNumber) {
  let day;

  switch (dayNumber) {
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
      dayName = "Invalid day number. Please enter a number between 1 and 7.";
  }

  return day;
}

console.log(getDay(2));
/*----------------------------------------------*/
//7.
let strs = ["a", "ab", "abc"];
let length = strs.map((str) => str.length);
console.log(length);
/*----------------------------------------------*/
//8.
function divisible(num) {
  if (num / 3 && num / 5) {
    console.log("Divisible by both");
  }
}
divisible(15);
/*----------------------------------------------*/
//9.
const square = (num) => num * num;
console.log(square(5));
/*----------------------------------------------*/
//10.
const person = { name: "John", age: 25 };
function destruct({ name, age }) {
  return `${person.name} is ${person.age} years old`;
}
console.log(destruct(person));
/*----------------------------------------------*/
//11.
function getSum() {
  let sum = 0;
  for (let i = 0; i < arguments.length; i++) {
    sum += arguments[i];
  }
  return sum;
}
console.log(getSum(1, 2, 3, 4, 5));
/*----------------------------------------------*/
//12.
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("success");
  }, 3000);
});
myPromise.then((result) => {
  console.log(result);
});
/*----------------------------------------------*/
//13.

function getMax(arr) {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(getMax([1, 3, 7, 2, 4]));
/*----------------------------------------------*/
//14.
function getKeys(obj) {
  return Object.keys(obj);
}
const user = { name: "John", age: 30 };
console.log(getKeys(user));
/*----------------------------------------------*/
//15.
function split(str) {
  return str.split(" ");
}
console.log(split("The quick brown fox"));

/*----------------------------------------------*/
//B. Part 2:
/*1.
--for of: iterates over values and Use when you need to exit the loop early using break, skip an item with continue  ---
--forEach : cannot stopped early and Use when you want to run a quick function on every item in an array and you do not need to stop the loop early*/

/*----------------------------------------------*/

/*2.
--Hoisting is moving declarations to the top of their scope 
example:
console.log(num); Output: undefined
var num = 10;  hoisting var num at the top 
console.log(num); Output: 10
--The Temporal Dead Zone (TDZ) is the time-based zone from the start of a block until a let or const variable is declared and initialized
example:
TDZ for num starts here (beginning of block)
console.log(num); Throws ReferenceError: Cannot access 'num' before initialization 
var num = 10;  TDZ ends here, variable is initializedinitialization 
console.log(num); Output: 10
 */

/*----------------------------------------------*/

/*3.

== compare value with value while === compare value and type
 */

/*----------------------------------------------*/

/*4.
try-catch: block safely executes code that might fail and prevents application crashes by routing errors to a designated handler. In asynchronous programming, it bridges the gap between background operations and synchronous error-handling flow
 */

/*----------------------------------------------*/

/*5. 
type conversion (Explicit) : makes by user Defined by the programmer using specific functions or syntax.
ex: 
Number("123") =>converted "123" string to 123 number
type coercion (Implicit) :makes by javascript itself Done automatically by the engine behind the scenes.Happens when an operation involves mixed data types.
ex:

0 + "1" + 2 => "012" make + concatination and coercion numbers to string and concatenate it 

*/
