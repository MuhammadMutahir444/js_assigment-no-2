// task no 1
// Answer 

// let city =prompt("enter your city name");
// if (city === "karachi") {
//       alert("Welcome to the city of lights");
// }

// task no 2
// Answer 

// let gender = prompt("enter your gender");
// if (gender === "male") {
//     alert("goood morning sir")
// }
// else if(gender === "female"){
//     alert("good morning Ma'am")
// }

// task no 3
// Answer 

// let signal = prompt("enter your color");
// if (signal === "red") {
//     alert("must stop")
// }
// else if (signal === "yellow") {
//     alert("ready to move")
// }
// else if(signal === "green"){
//     alert("move now")
// }

// task no 4
// Answer 

// let fuel = prompt("Enter remaining fuel in your car (in litres)")
// if (fuel < 0.25) {
//     alert("please refuel the fuel in your car")
// }

// task no 4
// Answer 

// var a = 4
// if (++a===5) {
//     alert("given condition for variable is a true")
// } 
// Record output: Alert displayed \ Yes.
// var b = 82;

// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }
// Record output: Alert displayed — No.
// var c = 12;

// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// Record output: Alert displayed — no.

// b . var c = 12;

// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// Record output: Alert displayed — No.

// if (c === 13) {
//     alert("condition 2 is true");
// }
// Record output: Alert displayed — Yes.

// if (++c < 14) {
//     alert("condition 3 is true");
// }
// Record output: Alert displayed — No.

// if (c === 14) {
//     alert("condition 4 is true");
// }
// Record output: Alert displayed — Yes.\

// d.
//  var material_cost = 20000;
// var labour_cost = 2000;

// let total_cost = material_cost + labour_cost;

// if (total_cost === material_cost + labour_cost) {
//     alert("The amount is equal");
// }

// if (true) {
//     alert("True");
// }

// if (false) {
//     alert("False");
// }

// // Record output: Alert displayed — Yes.\

// f.
// if ("car" < "cat") {
//     alert("car is smaller then cat")
// }

// task no 5 

// let subject1 = +prompt("Enter English marks");
// let subject2 = +prompt("Enter Math marks");
// let subject3 = +prompt("Enter Computer marks");

// let totalMarks = 300;
// let obtainedMarks = subject1 + subject2 + subject3;

// let percentage = (obtainedMarks / totalMarks) * 100;

// let grade;
// let remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("<br><br>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);

// task no 6

// var secretNumber = 7;

// var userGuess = +prompt("Guess the secret number (1 to 10):");

// if (userGuess === secretNumber) {
//   alert("congarjulation! Correct answer");
// } else if (userGuess + 1 === secretNumber) {
//   alert("Close enough to the correct answer");
// } else {
//   alert("Wrong guess, try again");
// }

// task no 7

// let divide = +prompt("Enter a number:");

// if (divide % 3 === 0) {
//   alert(divide + " is divisible by 3");
// } else {
//   alert(divide + " is not divisible by 3");
// }

// task no 8

// let num = +prompt("Enter a number:");

// if (num % 2 === 0) {
//   alert(num + " is an even number");
// } else {
//   alert(num + " is an odd number");
// }

// task no 9

// let weather = +prompt("Enter your number accoding to the weather")

// if (weather > 40) {
//     alert("it is too hot outside")
// }
// else if(weather > 30){
//     alert("the weather today is normal")
// }
// else if(weather > 20){
//     alert("today weather is cool")
// }
// else{
//     alert("OMG! today weather is soo cool")
// }

// task no 10

// let firstNum = +prompt("Enter first number:");
// let secondNum = +prompt("Enter second number:");
// let operation = prompt("Enter operation (+, -, *, %):");

// if (operation === "+") {
//   alert("Result: " + (firstNum + secondNum));
// } else if (operation === "-") {
//   alert("Result: " + (firstNum - secondNum));
// } else if (operation === "*") {
//   alert("Result: " + (firstNum * secondNum));
// } 
//  else if (operation === "%") {
//   if (secondNum === 0) {
//     alert("Cannot divide by zero!");
//   } else {
//     alert("Result: " + (firstNum % secondNum));
//   }
// } else {
//   alert("Invalid operation!");
// }


// task no 6

// var sub1 = prompt("Enter first subject name:");
// var sub2 = prompt("Enter second subject name:");
// var sub3 = prompt("Enter third subject name:");

// var totalMarks = 100;

// var marks1 = +prompt("Enter obtained marks for " + sub1 + ":");

// var marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + sub3 + ":");

// var perc1 = (marks1 / totalMarks) * 100;
// var perc2 = (marks2 / totalMarks) * 100;
// var perc3 = (marks3 / totalMarks) * 100;

// var grandTotal = totalMarks * 3;
// var totalObtained = marks1 + marks2 + marks3;
// var overallPerc = (totalObtained / grandTotal) * 100;


// document.write("<table border='1' cellpadding='8' cellspacing='0'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + perc1 + "%</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + perc2 + "%</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + perc3 + "%</td></tr>");
// document.write("<tr><th>Total</th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + overallPerc.toFixed(2) + "%</th></tr>");
// document.write("</table>");

task no 3