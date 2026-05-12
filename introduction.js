// javascript is a high level interpreted programming  laanguage used to make web pages interactive .it runs in browser and also on servers (Node js)

// varibles are containers used to store data so that we can use it later in a program 

// in javascript variable start with underscore,letter and $
// variable contains letters ,underscore,& and digit 
// reverse keyword is not variable  name 

// naming convention
// camelCase
// first letter is small and next word start with Capital letter 

let fullName="MOHIT KUMAR";


// pascal 
// every word starts with a capital letter 

class StudentData{

}


// snake Case

//words separated using underScore
let first_name="Mohit "
let total_marks=100;

// mostly used in databases,and python 
















let name ="Mohit kumar ";

// here name is variable and value of variable is "Mohit kumar"

// var 

// var is the oldest way to declare variables in JavaScript.
// var is function scoped 
// it can be redeclared and updated 
// it is hoisted and initialize with undefined 



var a=10;
console.log(a);// 10;


// redeclaration 

var a=10;
var a=20

console.log(a); // 20 , last value 


// Hoisting 

console.log(a); // unddefined 
var a=10;


// shortcut to make duplicate
// alt+shift+down key


// Function Scope

function test(){
  var x = 10;
}
console.log(x); // Error, Accessible only inside function






// stage of varibale 
// declaration
// initialixation
// use


// declaration

var a;


// initiazation

 a=10;

// use 

console.log(a);

// declarationa + initiazation
var name="mohit kumar";

// Block Scope Problem

if(true){
  var x = 100;
}
console.log(x); // 100 , var ignores block scope


Redeclaration

var a = 10;
var a = 20;
console.log(a); // 20


/*
Advantages of var
Simple
Works in older browsers
Flexible (can redeclare)

*/


//  Limitations of var 

// No block scope 
// Causes bugs in loops 
// Hoisting confusion 
// Not safe for large apps

// Avoid var in modern JavaScript



// Let




// Why let was introduced?

// To fix problems of var:
// Block scope issue
// Hoisting confusion
// Safer code


// 2. Definition

// Block scoped
// Cannot be redeclared
// Can be updated
// Hoisted but in TDZ


// 3. Syntax
let name ="MOHIT KUAMAR";


// Block Scope

if(true){
  let x = 10;
}
console.log(x); // Error





// what is Temporal Dead Zone 

// time between hoisting and intialization 
// during this period varibale exiist but cannot be accessed 

// it happend mainly with let and const


// Hoisting + TDZ

console.log(a);// here memory is created but not given any value  ReferenceError
let a = 10;

// TDZ with pie

console.log(pi);
const pi=3.14;


// Advantages of let

// Block scope
// Avoids bugs
// Clean code
// Better for loops


// Limitations of let

// TDZ confusion  
// Cannot redeclare



// Const

// Definition

// Block scoped
// Cannot redeclare
// Cannot update
// Must initialize

// used for constant variable
// cannot be reassigned 

// Syntax
const pie=10;


// error
const a=10;
a=20;// error 

// must initilize it 
const a;// error 




// Object Behavior

const obj={
    name:"mohit"
};
obj.name="dhoni";

console.log(obj)// allowed ,value is mutable 



// Advantages

// Safe 
// Prevent accidental changes 
// Best for constants 


//limitation
//cannot reassigne 


// Production Use

// ✔ Default choice in real projects



//                          comparison


// Feature               	var	         let	        const

// Scope	                Function	 Block	        Block
// Redeclare            	Yes          No	            No
// Update               	Yes	         Yes	        No
// Hoisting	                Yes     	 Yes	        Yes
// TDZ                  	No	         Yes	        Yes     