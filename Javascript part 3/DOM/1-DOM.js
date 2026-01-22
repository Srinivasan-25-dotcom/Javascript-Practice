//DOCUMENT OBJECT MODEL - DOM 


const heading = document.getElementById("heading");
//print heading 
console.log(heading);
//returns object 
console.log(heading.style); // to get styles in heading id

//change background color 
heading.style.background = "yellow";

//give color to text
heading.style.color = "green";

//add padding to text
heading.style.padding = "10px";

//change text file 
heading.innerText = "DOM MANIPULATION";

// initializing for first id 
const first = document.getElementById("first");

//changing the background color  of first id 
first.style.background = "blue";

//changing the color of text in first id
first.style.color = "orange";

// add padding to the first id 
first.style.padding = "20px";

//change the text of first id 
first.innerText = "FIRST ELEMENT IS BEING CHANGED!";

// to make the first id to italic 
first.innerHTML = "<i>FIRST ELEMENT IS CHANGED TO ITALIC!</i>";

// change the second one to span 
heading.innerHTML = "<span>DOM MANIPULATION IS BEING CHANGED TO SPAN</span>";

// get elements by id using query selector 
const para = document.querySelector("#first_para");
para.style.color = "red";
para.style.background = "black";
para.style.padding = "17px";
para.style.fontFamily = "Poppins, sans-serif";

//change the paragraph in to bold 
para.innerHTML = "<b> BE BOLD !! AND STAY STRONG !! </b>";

//manipulations on container class in ul 
// const container = document.querySelector(".container ul li:nth-child(2)");
// container.style.background = "gray";
// container.style.color = "Azure";

//target entire list 
const list = document.querySelectorAll(".container ul");

//make the list appear bigger 
list.style.fontSize = "30px";
list.style.fontFamily = "Poppins, sans-serif";
