// conditional statements:-desison lene ke liye use hota hai.

// 

// const prompt = require("prompt-sync")();
// let age = prompt("Enter your age: ");
// if (age >= 18) {
//     console.log("You are eligible to vote.");
// }else{
//     console.log("You are not eligible to vote.");

// }

//conditional staatements- if,else,else if

// const prompt = require("prompt-sync")();

// let marks = prompt("Enter your marks: ");

// if (marks >= 90) {
//     console.log("Grade: A");

// } else if (marks >= 80) {
//     console.log("Grade: B");

// } else if (marks >= 70) {
//     console.log("Grade: C");

// } else if (marks >= 60) {
//     console.log("Grade: D");
// }


// let marks = 80
// if(marks >=90){
//     console.log("Grade A")

// }

// else if (marks >=70){
//     console.log("Grade B")
// }

// else if (marks >=50){
//     console.log("Grade C")
// }

// else {
//     console.log("Fail")
// }

//largest of three numbers

// let a = 10
// let b = 50
// let c = 40

// if (a > b && a>c) {
//     console.log("a is greater")
// }

// else if (b > a && b > c){
//     console.log("b is greater")
// } else {
//     console.log("c is greater")
// }  

// ATM Withdrawl System

//  let balance = 5000
//   const prompt = require("prompt-sync")();
//   let pin = prompt("Enter your pin:")

// if (pin == 1234){
//      let withdraw = prompt("Enter your withdraw amount:")

//      if (withdraw <= balance) {
    

//      balance = balance - withdraw;
//      console.log("withdrawal successfull")
//      console.log("Availabal balance is :",balance)

//     }else {
//     console.log("Insufficient balance")
//  } 
// } else{
//      console.log("please enter correct pin")
//  }


//Movie Ticket Price

// const prompt = require("prompt-sync")();
// let age = number(prompt("Enter your age:"))
// if (age < 5) {
//     console.log("Free Ticket")

// }

// else if(age <= 18) {
//     console.log("Ticket price = 100₹")
// }

// else {
//     console.log("Ticket price = 200₹")
// }

//Login system

// const promp = require("prompt-sync")();

// let username =prompt("Enter your username:")
// let password=prompt("Enter your password:")

// //let username = "admin"
// //let password = "1234"

// if (username === "admin" && password === "1234"){
//     console.log("valid credentials")
// }

// else {
//     console.log("Invalid credential")
// }


//Discount Calculator

// const propmt = require("prompt-sync")();
// let shopping_amount = prompt("Enter your shopping_amount:")
// let discount = 0
// let finalAmount

// if (shopping_amount > 5000) {
//     discount = shopping_amount * 20/100
//     finalAmount = shopping_amount - discount

// }

// else if (shopping_amount > 2000) {
//     finalAmount = shopping_amount - (shopping_amount * 10/100)

// } else {
//     finalAmount = shopping_amount
// }

// console.log("Original Amount:",shopping_amount)
// console.log("Discount Amount:",discount)
// console.log("Final Amount you have to pay:",finalAmount)

// let units = 150
// let bill


// if (units <= 100){
//     bill = units * 5
// }

// else if (units <= 200) {
//     bill =units *7

// }

// else{
//     bill = units *10
// }

// console.log("Bill Amount:",bill)

// 2-digit,3-digit,4-digit

// let num = 678
// if(num >= 10 &&  num <= 99){
//     console.log("2 digit number")
// }

// else if(num >= 100 && num <= 999){
//     console.log("3 digit number")
// }

// else if(num >= 1000 && num <= 9999){
//     console.log("4 digit number")
// }

// else{
//     console.log("Not a 2,3 or 4 digit number")
// }


// num = Math.abs(num) ka use karne par ham negetive number ko bhi digit me bata sakte hai isme negetive number ko positive number me convert kar deta hai.




