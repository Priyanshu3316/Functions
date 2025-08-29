// function abcd() {
//     Ise function declaration khte h
// }

// let func = function() {
//     Ise function expression khte h
// }

// let func = () => {
//     Ise arrow function khte h
// }

// function params(v1 = 0, v2 = 0) { //Parameters  v1, v2 = 0 ye value default parameter h
//   console.log(v1 + v2);
// }
// params(5, 6); //Arguments

// function func (...val) {
//     console.log(val);
// }
// func(1,2,3,4,5,6,7,8)

// function abcd(val) {
//   val();
// }
// abcd(function () {
//   console.log("hey");
// });

// let a = 12;
// function abc() {console.log("Hey");} // Pure Function
// function abd() {a++;} // Impure Function - a ki value change kr rha h

// Closures -> Woh functions jo return kre ek aur function aur return hone wala function humesha use krega parent function ka koi variable

// function abcd() {
//   let a = 12;
//   return function () {
//     console.log(a);
//   };
// }

// Lexical Scoping - a ka scope abcd ke pure function m h, bahar access nhi kr skte, b ka scope bcde m h use bahar access ni kr skte function ke, ise lexical scoping khte h

// function abcd() {
//   let a = 12;
//   function bcde() {
//     let b = 33;
//     function cdef() {
//       let c = 45;
//     }
//   }
// }

// (function abcd() {    ** IIFE **
//   console.log("hey");
// })()

// Hoisting
// abcd(); -> Function Declaration Hoist hote h, but Function Expression Hoist nhi hote h

// function abcd() {      function declaration
//   console.log("Hello");
// }

// let abcd = function () {   function expression-> isme error dega, kyuki ye variable h, let m phle access nhi kr skte h
//   console.log("Hello");
// };

// function getScore(...scores) {      Random Question
//   console.log(scores);
//   let total = 0;
//   scores.forEach(function(val) {
//     total = total + val;
//   });
//   console.log(total);
// }
// getScore(10,12,13,14);

// function checkAge(age) {       *?*?Early Return*?*?
//   if(age<18) return console.log("Too young");
//   return "Allowed";
// }

// function abcd(val) {``abcd ek higher order function h
//   val();
// }
// abcd(function() {
//   console.log("Hey");
// })

// BMI Calculator
// function bmi(weight, height) {
//   return weight/(height*height)
// }
// console.log(bmi(69,1.7).toFixed(2))

// Discount Calculator the is reusable with HOF

function discountCalculator(discount){
  return function(price) {
    return price - price * (discount / 100)
  }
}
let discounter = discountCalculator(10);
console.log(discounter(400));