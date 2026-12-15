/* let priority: number; */
/* 
priority = 3;
priority = 1;

priority = 999;
priority = -10;
 */
/* 
type User = {
  id: string;
  name: string;
  email: string;
}

const user: User = {
  id: "1",
  name: "Anna",
  email: "anna@gmail.com"
} */

/* interface User {
  id: string;
  name: string;
  email: string;
}

const user: User = {
  id: "1",
  name: "Anna",
  email: "anna@gmail.com"
} */
/* 
type Status = "pending" | "in-progress" | "completed";
type Priority = "low" | "medium" | "high";
type ID = string | number;

type Tags = string[];

type Calculate = (a: number, b: number) => number;


interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}
 */

/* type Status = "pending" | "in-progress" | "completed";
type Priority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
}
 */

// Union types
/* let value: string | number;

value = "Hello";
value = 42; */

// literal types

/* type Direction = "left" | "right" | "up" | "down";


let playerDirection: Direction = "left";

let enemyDirection: Direction = "right";


function move(direction: Direction): void {
  console.log(`Moving: ${direction}`);
}

move("up");
move("left");


type PriorityLevel = 1 | 2 | 3;

let level: PriorityLevel = 2; */


/* interface Product {
  name: string;
  description?: string;
  price: number;
}


const product: Product = {
  name: "Keyboard",
  price: 499,
  description: "Good keyboard"
};

console.log(product.description?.toUpperCase());


if (product.description !== undefined) {
  console.log(product.description.toUpperCase());
}


const description = product.description ?? "No description provided";

const displayDescription = product.description?.toUpperCase() ?? "No description provided"; */

/* const spentMinutes = 0;

console.log(spentMinutes || 30);
console.log(spentMinutes ?? 30);



 */

/* function displayVale(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

displayVale("Hello");
displayVale(42);

 */




/* data = 42;
data = true;
data = ["HTML", "CSS", "JS"]; */

/* const data: any = 42;

console.log(data.toUpperCase());

 */
/* 
function processData(data: unknown): void {
  if (typeof data === "string") {
    console.log(data.toUpperCase());
  } else {
    console.log("Unsupported data type");
  }

}

processData("Hello");
processData(42);
processData(true);

 */



/* function add(a: number, b: number): number {
  return a + b;
}
 */

type Operation = (a: number, b: number) => number;

const add: Operation = (a, b) => a + b;

const substract: Operation = (a, b) => a - b;

const multiply: Operation = (a, b) => a * b;


console.log(add(10, 5));
console.log(substract(10, 5));
console.log(multiply(10, 5));


