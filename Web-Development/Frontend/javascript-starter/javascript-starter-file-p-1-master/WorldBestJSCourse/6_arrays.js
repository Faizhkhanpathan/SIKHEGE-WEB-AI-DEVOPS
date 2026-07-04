//* ======================================
//* ARRAYS IN JAVASCRIPT
//* =====================================

//! Iterable - object where you can use the for-of loop
//! Array-like object - Any object with length property and use indexes to access items
//! Arrays as Objects:  Arrays in JavaScript are a specific type of object that has numeric keys (indices) and a length property. The indices are automatically maintained, and the length property is automatically updated when you add or remove elements from the array.
//! typeof Operator: The typeof operator in JavaScript returns "object" for both arrays and regular objects.

//* JavaScript Array is a data structure that allows you to store and organize multiple values within a single variable. It is a versatile and dynamic object. It can hold various data types, including numbers, strings, objects, and even other arrays. Arrays in JavaScript are zero-indexed i.e. the first element is accessed with an index 0, the second element with an index of 1, and so forth.

//* ======================================
//*  Creating Arrays:
//* =====================================

//? Arrays in JavaScript can be created using the Array constructor or with array literals (square brackets []).

//? Using Array constructor

// ---------------------------------------------------------------


// ex 1:

// const emptyArray = new Array(); 

// 2. Creating an Array with ElementsIf you pass two or more arguments 
// (or a single non-numeric argument), a new array is created containing those exact element


// const fruits = new Array('Apple', 'Banana', 'Orange'); 
// // Output: ['Apple', 'Banana', 'Orange']

// const singleString = new Array('Hello'); 
// // Output: ['Hello']

// ex2


// const sparseArray = new Array(5); 
// Output: [empty × 5] (Length is 5, but contains no values)


// ex 3: 

// javascriptconst filledArray = new Array(3).fill(0); 
// Output: [0, 0, 0]

// -------------------------------------------------------------
//? Using array literal

//? we can also create an empty array

//* ======================================
//*  Accessing Elements:
//* =====================================
//?👉 Accessing Elements:  Array elements are accessed using zero-based indices.

//* ======================================
//*  Modifying Elements:
//* =====================================
//?👉  Modifying Elements: You can modify array elements by assigning new values to specific indices.

//* =============================================
//*  Array Traversal / Iterating Over Arrays
//* ============================================
//?👉 Array Traversal / Iterating Over Arrays
//? 1: for of loop , also known as iterable
//* for...of Loop: The for...of loop is used to iterate over the values of an iterable object, such as arrays, strings, or other iterable objects.

//? 2: for in loop
//* for...in Loop: The for...in loop is used to iterate over the properties (including indices) of an object.

// ? 3: forEach Method
//* The arr.forEach() method calls the provided function once for each element of the array. The provided function may perform any kind of operation on the elements of the given array.

// ? 4: map function
//* map() creates a new array from calling a function for every array element. map() does not change the original array.

//todo Practice Time
//! write a program to Multiply each element with 2
// const numbers = [1, 2, 3, 4, 5];
// forEach -  Performs an action on each element
// map -  Creates a new array with transformed elements

//* ==========================================================================
//*  How to Insert, Add, Replace and Delete Elements in Array(CRUD) - p1
//* ==========================================================================

//? 👉 How to Insert, Add, Replace and Delete Elements in Array(CRUD)

//? 1: push(): Method that adds one or more elements to the end of an array.
//? 2: pop(): Method that removes the last element from an array.
//? 3: unshift(): Method that adds one or more elements to the beginning of an array.
//? 4: shift(): Method that removes the first element from an array.

//* ==========================================================================
//*  what if, we want to add or remove anywhere in an elements - p2
//* ==========================================================================

//? The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place

//* syntax
//? splice(start, deleteCount, item1, item2, /* …, */ itemN)
// let fruits = ["apple", "orange", "banana", "mango"];

//! what if you want to add the element at the end

//todo Challenge time
// 1: Add Dec at the end of an array?
// 2: What is the return value of splice method?
// 3: Update march to March (update)?
// 4: Delete June from an array?

// const months = ["Jan", "march", "April", "June", "July"];

//* =========================================
//*  Searching in an Array
//* =========================================
//?👉  Searching and Filter in an Array

//? For Search we have - indexOf, lastIndexOf & includes
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

//?1: indexOf Method: The indexOf method returns the first index at which a given element can be found in the array, or -1 if it is not present.
// syntax
// indexOf(searchElement);
// indexOf(searchElement, fromIndex);

//? 2: lastIndexOf Method: The lastIndexOf() method of Array instances returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex.

//? 3: The includes method checks whether an array includes a certain element, returning true or false.
// Syntax
// includes(searchElement)
// includes(searchElement, fromIndex)

//* =========================================
//*  Filter in an Array
//* =========================================
//? Search +  Filter
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

//? 1: find Method: The find method is used to find the first element in an array that satisfies a provided testing function. It returns the first matching element or undefined if no element is found.

//? 2: findIndex Method: The findIndex() method of TypedArray instances returns the index of the first element in a typed array that satisfies the provided testing function. If no elements satisfy the testing function, -1 is returned.

//* 3:  filter Method: The filter method creates a new array with all elements that pass the test implemented by the provided function.
// syntax:
//? filter(callbackFn)
//? filter(callbackFn, thisArg)

// UseCase: In E-commerce website when we want to Remove or delete any product from addToCart page.
//! Ex. le'ts say user wants to delete value 6.
// let value = 6;
// const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];

// Practice time
// !Example 2: Filtering Products by Price
// const products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Phone", price: 800 },
//   { name: "Tablet", price: 300 },
//   { name: "Smartwatch", price: 150 },
// ];
// Filter products with a price less than or equal to 500

// //! Filter unique values
// const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];

//* =========================================
//*  How to Sort and Compare an Array
//* =========================================
//? How to Sort and Compare an Array
//? Sorting an Array: The sort method sorts the elements of an array in place and returns the sorted array. By default, it sorts elements as strings.

// const fruits = ["Banana", "Apple", "Orange", "Mango"];

//* =========================================
//*  Very Important Array Methods
//* =========================================

//? Map(), Filter(), Reduce(),
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

//? Map(), Reduce(), Filter()
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

// Original array of numbers
// const numbers = [1, 2, 3, 4, 5];

// Using map to square each number and create a new array

//? Reduce method
// The reduce method in JavaScript is used to accumulate or reduce an array to a single value. It iterates over the elements of an array and applies a callback function to each element, updating an accumulator value with the result. The reduce method takes a callback function as its first argument and an optional initial value for the accumulator as the second argument.
// syntax
// array.reduce(function callback(accumulator, currentValue, index, array) {
//   // Your logic here
//   // Return the updated accumulator value
// }, initialValue);

// callback: A function that is called once for each element in the array.
// accumulator: The accumulated result of the previous iterations.
// currentValue: The current element being processed in the array.
// index (optional): The index of the current element being processed.
// array (optional): The array reduce was called upon.
// initialValue (optional): An initial value for the accumulator. If not provided, the first element of the array is used as the initial accumulator value.




// ------------------------------------------------------



// if([]==[]){
//     console.log("equal")
// }else{
//     console.log("Not equal")
// }   


// --------------------

// if([]===[]){
//     console.log("equal")
// }else{
//     console.log("Not equal")
// }   


// output : Not equal

// In JavaScript, [] == [] evaluates to false because they are two distinct array objects stored at different memory locations. 


// ---------------------------------------------------------------

// if([10]==[10]){
//     console.log("equal")
// }else{
//     console.log("Not equal")
// }   


// output : Not equal


// In JavaScript, your code logs "Not equal" because arrays are objects, and objects are compared by their reference in memory, not by their content

// -------------------------------------------


// console.log(undefined == undefined)



// 2. JavaScript compares their memory addresses, not their contentsWhen you use == or === on arrays, JavaScript does not look at the numbers inside them. Instead, it compares where they are stored in your computer's memory (their references).array1 is stored at Address A.array2 is stored at Address B.Since Address A ≠ Address B, the condition evaluates to false, and it runs the else block.




// -----------------------------------------------


// Arrow functions cannot be used with the new keyword in JavaScript



// javascriptconst User = (name) => {
//     this.name = name;
//   };
  
//   // This line will crash your script
//   const user1 = new User("Alice"); 
//   // ❌ TypeError: User is not a constructor


// --------------------------------------

// javascriptconst User = function(name) {
//     this.name = name;
//   };
  
//   // This now works perfectly
//   const user1 = new User("Alice"); 
//   console.log(user1.name); // Output: Alice


// --------------------------------------------

// class User {
//     constructor(name) {
//       this.name = name;
//     }
//   }
  
//   const user1 = new User("Alice");
//   console.log(user1.name); // Output: Alice



//---------------------------------------------------------------------------------------

// var a=50;
// {
//     a=5000
// }
// let b=a; //5000
// {
//     let b=5000
// }
// console.log(b)


// output is 
//5000

// -----------------------------------------------------------

// var a=50;
// function add1(){
//     a=5000
// }
// let b=a; //5000
// function add2(){
//     let b=5000
// }
// console.log(b)

//output //50


// Bhai, aapka logic clear hai, par code execution ka sequence aur variable scoping ki wajah se output 50 aa raha hai.

// 1. var a = 50;Memory mein a ban gaya aur uski value 50 set ho gayi.
// 2. function add1() { a = 5000 }Yeh function sirf declare hua hai, call nahi hua.Isliye a ki value abhi bhi 50 hi hai, change nahi hui.


// 3. let b = a;a ki current value 50 thi, toh b ke andar 50 copy ho gaya.

// 4. function add2() { let b = 5000 }Yeh function bhi sirf declare hua hai, call nahi hua.Aur agar call hota bhi, toh iske andar wala b ek alag local (block) variable hai, jo bahar wale b ko touch nahi kar sakta.

// 5. console.log(b)Bahar wale b ki value shuru se 50 hi thi aur kabhi update nahi hui. Isliye output 50 aaya.


// -------------------


// function add1(){
//     a = 5000; // Global 'a' ko change karega
// }

// add1(); // 1. Pehle function call karo takki 'a' 5000 ho jaye

// let b = a; // 2. Ab 'b' ke andar 5000 copy hoga

// console.log(b); // Output: 5000



//-----------------------------------------------------------------------------
 

//perform oprations in an array

// let arr=[1,4,8]
// let copy=[...arr]
// copy[1]=copy[1]+8
// console.log(copy);




