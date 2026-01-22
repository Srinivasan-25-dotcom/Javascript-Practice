// two phases in functions 
// 1. function declaration phase 
// 2. function execution phase 

function greet(name="guest"){
    if(name === undefined){
        name = "new guy";
    }
    return `Hello, ${name}! Welcome to Javascript functions.`
}

console.log(greet("harini"))

function welcome(firstname,lastname){
    if(firstname === undefined){
        firstname = "John";
    }
    if(lastname === undefined){
        lastname = "Doe";
    }
    return `Welcome, ${firstname} and ${lastname}! to our site.`;
}

console.log(welcome("Srihari","srini"));

var add = function(x){
    return x + 5;
}

console.log(add(15));

const run = (function(){
    console.log("I am running immediately");
}); 

run();

(function(name){
    console.log(`Hello ${name}! welcome to IIFE`);
})("srihari");

const Person = {
    firstname:"Srini",
    lastname:"thi",
    fullname:function(){
        return `${this.firstname} ${this.lastname}`;
    }
}

console.log(Person.fullname());