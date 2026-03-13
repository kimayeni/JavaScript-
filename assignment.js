//TASK 1
// Variable declarations
let firstName = "Kim";
const PI = 3.14159;
let age = 21;
let isStudent = true;
let favoriteColor = null;
let undefinedVariable;

// Dynamic typing demonstration
age = "twenty-one";

// Logging types before dynamic typing
console.log("Before dynamic typing:");
console.log(typeof firstName);
console.log(typeof PI);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof favoriteColor);
console.log(typeof undefinedVariable);

// Logging types after dynamic typing
console.log("After dynamic typing:");
console.log(typeof age);


//TASK 2
const person = {
  name: "Kim",
  age: 21,
  city: "Lagos",
  hobbies: ["gaming", "coding", "music"]
};

// Adding new property
person.email = "kim@example.com";

// Changing city
person.city = "Abuja";

// Log object
console.log(person);
const numbers = [10, 20, 30, 40, 50];

// Add two numbers
numbers.push(60);
numbers.push(70);

// Remove first number
numbers.shift();

// Access third element
console.log(numbers[2]);

// Log full array
console.log(numbers);


//TASK 3
//Function Declaration
function greetUser(userName) {
  return "Hello, " + userName + "! Welcome.";
}
console.log(greetUser("Kim"));

//Function Expression
const calculateArea = function(length, width) {
  return length * width;
};

console.log(calculateArea(5, 4));

// Arrow Function
const squareNumber = (num) => {
  return num * num;
};
console.log(squareNumber(6));


// TASK 4
function processArray(arr, callback) {
  const newArray = [];

  for (let i = 0; i < arr.length; i++) {
    newArray.push(callback(arr[i]));
  }
  return newArray;
}
const doubledNumbers = processArray(numbers, (num) => num * 2);
console.log(doubledNumbers);


// A higher-order function is a function that takes another function
// as a parameter or returns a function.
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}
const multiplyBy5 = createMultiplier(5);
console.log(multiplyBy5(10));


// Dynamic typing with functions
function displayInfo(data) {
  if (typeof data === "string") {
    console.log("This is a string:", data);
  } 
  else if (typeof data === "number") {
    console.log("This is a number:", data);
  } 
  else if (typeof data === "object" && data !== null) {
    console.log("This is an object:", data);
  }
}
displayInfo("Hello world");
displayInfo(100);
displayInfo(person);


// TASK 5
const userProfile = {
  id: 1,
  username: "kim_dev",
  isActive: true,
  permissions: ["read", "write", "delete"]
};

function renderProfile(profile) {

  console.log("User ID:", profile.id);
  console.log("Username:", profile.username);

  if (profile.isActive) {
    console.log("Status: User is active");
  } else {
    console.log("Status: User is inactive");
  }

  console.log("Permissions:");

  profile.permissions.forEach(permission => {
    console.log("- " + permission);
  });
}

renderProfile(userProfile);