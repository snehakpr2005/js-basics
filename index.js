// String variable
var greet = "my name is sneha";
console.log(greet);

// Function with parameters
var userName = "sneha";
var userAge = 20;
var isStudent = true;

function welcomeUser(name, age, isStudent) {
  console.log(`Welcome ${name}, you are ${age} years old. Student status: ${isStudent}`);
}
welcomeUser(userName, userAge, isStudent);

// Variables
let fruit = "apple";
const vegetable = "carrot";
var shakes = "mango shakes";

console.log(`fruit: ${fruit}, vegetable: ${vegetable}, shakes: ${shakes}`);

// Arrow functions
const add = (a, b) => a + b;
console.log(`sum: ${add(5, 10)}`);

const multiply = (a, b) => a * b;
console.log(`multiply two numbers: ${multiply(5, 10)}`);

const square = (x) => x * x;
console.log(`square of x: ${square(7)}`);

// Object with method
const employee = {
  name: "harpreet",
  age: 20,
  position: "developer",
  welcome: function () {
    return `Welcome ${this.name}, you are ${this.age} years old and your position is ${this.position}`;
  }
};
console.log(employee.welcome());

// If-Else
const number = 15;
if (number > 0) {
  console.log(`${number} is a positive number`);
} else if (number < 0) {
  console.log(`${number} is a negative number`);
} else {
  console.log(`${number} is equal to 0`);
}

// Switch
const day = 6;
switch (day) {
  case 1:
    console.log("monday");
    break;
  case 2:
    console.log("tuesday");
    break;
  case 3:
    console.log("wednesday");
    break;
  case 4:
    console.log("thursday");
    break;
  default:
    console.log("Invalid day");
}

// For loop
for (let i = 1; i < 5; i++) {
  console.log(`Iteration ${i}: ${i * i}`);
}

// While loop
let count = 1;
while (count <= 7) {
  console.log(`count is: ${count}`);
  count++;
}

// Do-While loop
let num = 1;
do {
  console.log(`number: ${num}`);
  num++;
} while (num <= 8);

// Array
const fruits = ["Apple", "Banana", "Cherry", "Grapes"];
console.log(`first fruit: ${fruits[0]}, second fruit: ${fruits[1]}, fourth fruit: ${fruits[3]}`);

// For loop with index
for (let i = 0; i < fruits.length; i++) {
  console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

// For-of loop
for (const fruit of fruits) {
  console.log(`Fruit: ${fruit}`);
}

// Map (returns a new array)
fruits.map((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
});
console.log(fruits.map((fruit) => "fruit = " + fruit));

// ForEach
fruits.forEach((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
});

// Array operations
fruits.push("Mango");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("Orange");
console.log(fruits);

fruits.splice(2, 2, "Grapes");
console.log(fruits);

fruits.sort();
console.log(fruits);

fruits.reverse();
console.log(fruits);

console.log(fruits.filter((fruit) => fruit.startsWith("B")));
console.log(fruits.find((fruit) => fruit.startsWith("O")));
console.log(fruits.includes("Grapes"));

// Spread operator
const numbers = [5, 10, 15, 20, 25, 30];
const morenumbers = [35, 40, 45, 50, 55];
const allnumbers = [...numbers, ...morenumbers];
console.log(allnumbers);

// React Component Example
const Sum = ({ numbers }) => {
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  return `The sum is ${sum}`;
};

console.log(Sum({ numbers: [1, 2, 3, 4, 5] }));

// Function with Rest Parameters
var greetMessage = "my name is sneha";
console.log(greetMessage);

// function renamed to greetUser
function greetUser(name, ...messages) {
  console.log(`Hello, ${name}!`);
  messages.forEach((message) => {
    console.log(`Message: ${message}`);
  });
}



const user = {
  username : "har",
  age : 20,
  classes: "mca",

};


const user2 = {
  username : "madhvi",
  age : 19,
  classes : "mca",
};

const{username , age, classes} = user2;

console.log(`username: ${username}, age: ${age},class: ${classes}`);



const colors = ["red", "green", "blue"];
const [firstColor, secondColor, thirdColor] = colors;
console.log(`First Color: ${firstColor}, Second Color: ${secondColor}, Third Color: ${thirdColor}`);



const fetchData = ()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve ("successfull");
    },2000);

    });
  };


  fetchData()
  .then((data)=>{
    console.log(data);
  })
  .catch((error)=>{
    console.error("Error:",error);
  });



const name = "sneha";
const userage = 20;

const greetingMessage = `Hello, my name is ${name}, I am ${userage} years old.`;
console.log(greetingMessage);


const fetchData1 = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Done!");
    }, 1500);
  });
  return promise;
};


  setTimeout(() => {
  console.log("Timer is done!");
  fetchData1()
    .then((text) => {
      console.log(text);
      return fetchData1();
    })
    .then((text2) => {
      console.log(text2);
    });
}, 2000);

console.log("Hello sir");
console.log("Hey madam ! are you busy!!");

  








