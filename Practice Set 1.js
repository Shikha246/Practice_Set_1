// Q1. Given an array of numbers, return a new array that only has the numbers that are 8 or smaller.

const arrOfNumbers = [3, 6, 10, 8, 2, 5, 13, 15];
const newArr =arrOfNumbers.filter((a)=> a<8);
console.log(newArr);

// Q2.Given an array of strings, return a new array that only includes those that are 5 characters or fewer in length.

const arrOfWords = ["neoG", "is", "family", "love", "hackathon", "camping"]
const newarrOfWords= arrOfWords.filter((s) => s.length <=5);
console.log(newarrOfWords);

// Q3. Given an array of objects. Return an array with all the male characters.

const characters = [ { name: 'Luke Skywalker', height: 172, eye_color: 'blue', gender: 'male', }, { name: 'Darth Vader', height: 202, eye_color: 'orange', gender: 'male', }, { name: 'Leia Organa', height: 150, eye_color: 'brown', gender: 'female', }, { name: 'Anakin Skywalker', height: 188, eye_color: 'blue', gender: 'male', }, ];
const newcharacters = characters.filter((c)=> c.gender ==="male");
console.log(newcharacters);
console.log("=======================================");
// Q4.Take the same array as above. Return an array with all characters whose height is greater than 170
const allCharHeight = characters.filter((d) => d.height < 170);
console.log(allCharHeight);

// Q5.Take the same array as above. Get the names of all the male characters whose height is greater than 180. Then render these names on the viewport. The names should be shown in the colour of their eye, as shown below.
const allChar = characters.filter((d) => d.height > 180  && d.gender === "male");

const renderingOp= document.querySelector("#output");

allChar.forEach((char) => {
    const p = document.createElement("p");
    p.textContent = char.name;
    p.style.color=char.eye_color;
    renderingOp.appendChild(p);
});
