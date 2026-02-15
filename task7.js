 SECTION 1 – DATE OBJECT TASKS

TASK 1 – Custom Digital Clock 

function startClock() {
    setInterval(() => {
        let now = new Date();

        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        // Add leading zero
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        console.log("Current Time:", hours, ":", minutes, ":", seconds);
    }, 1000);
}

// startClock();   // Uncomment to run clock


Output Example:
Current Time: 14 : 05 : 09
Updates every second


 TASK 2 – Find Current Day Name 

let today = new Date();
let dayNumber = today.getDay();

let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

console.log("Today is", days[dayNumber]);


Output:
Today is Monday (example)



TASK 3 – Age Calculator 

let birthYear = 2003;
let currentYear = new Date().getFullYear();

let age = currentYear - birthYear;

console.log("Your age is", age);

Output (if current year 2026):
Your age is 23



 TASK 4 – Create Specific Date 

let customDate = new Date();

customDate.setFullYear(2020);
customDate.setMonth(7);     // August (Month starts from 0)
customDate.setDate(15);
customDate.setHours(10);
customDate.setMinutes(30);
customDate.setSeconds(45);

console.log("Custom Date:", customDate.toLocaleString());


Output:
15/8/2020, 10:30:45 AM (format may vary)




 SECTION 2 – setTimeout & setInterval
 TASK 5 – Delayed Message 

setTimeout(() => {
    console.log("Welcome Naveen");
}, 3000);


Output after 3 seconds:
Welcome Naveen

TASK 6 – Stop Interval After 5 Seconds 

let count = 1;

let interval = setInterval(() => {
    console.log(count);
    count++;

    if (count > 5) {
        clearInterval(interval);
        console.log("Stopped");
    }
}, 1000);


Output:
1
2
3
4
5
Stopped

 SECTION 3 – Promise Practice


 TASK 7 – Simple Promise 

let number = 15;

let checkNumber = new Promise((resolve, reject) => {
    if (number > 10) {
        resolve("Valid number");
    } else {
        reject("Invalid number");
    }
});

checkNumber
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Promise completed"));


If number = 15
Output:
Valid number
Promise completed

If number = 5
Output:
Invalid number
Promise completed




 SECTION 4 – Fetch API Task


 TASK 8 – Fetch Product Prices 

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        data.forEach(product => {
            console.log("Product:", product.title);
            console.log("Price:", product.price);
            console.log("-----------------");
        });
    })
    .catch(error => console.log("Error:", error));


Output Example:
Product: Fjallraven Backpack
Price: 109.95
-----------------
Product: Mens Casual T-Shirt
Price: 22.3
-----------------



 SECTION 5 – Execution Order Task


function one(){
  console.log("one");
}

function two(){
  console.log("two");
}

function three(){
  console.log("three");
}

one();
setTimeout(two,0);
three();


Predicted Output:
one
three
two

Explanation:
- one() runs first (normal function call)
- setTimeout(two,0) goes to Web API
- three() runs next
- After call stack is empty, event loop executes two()
