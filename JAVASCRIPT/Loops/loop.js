// print square of Numbers

// for (let i = i; i <=10; i++) {
//     console.log(i*i)
// }



// Numbers divisible by 3
// 1-100

// for (let i = 1; i <= 100; i++) {
//     if(i % 3 == 0){
//         console.log("number is divisible by 3 :" ,i)
//     }
// }


// Number divisible by 3 and 5
//1-100

// for(let i = 1; o <= 100; i++) {
//     if(i % 3 == 0 && i % 5 == 0) {
//         console.log("number is divisible by 3 & 5 :",i)
//     }
// }


// Factorial numer

//4!= 4*3*2*1

// let fact = 1
// for (let i = 1 ; i<= 4; i++) {
//     fact = fact * i
// }

// console.log("Factorial =",fact)


// While loops
// ye loop me hame pata nhi hota hai  ki loop kha tak chelega isme condition hame pata nhi hota hai.

// syntax= while (condition){
// code
// inc/dec
//}

//print 1 to 5

// let i = 1 

// while (i <= 5) {
//     console.log(i)

//     i++
// }


//Even numbers

//range 20-40

// let i = 20
// while(i <= 40) {
//     console.log("Even number:",i)
//     i = i + 2
// }


// let i = 20
// let count = 0

// while (i >= 40) {
//     console.log("Even Number :",i)
//     count = count + 1

//     i = i+2
// }

// console.log("Total even numbers:",count)



// let num = 24567

// let count = 0
// let temp = num

// while(num>0) {
//     count = count + 1
//     num = Math.floor(num/10)
// }

// console.log("Number of digits in" + temp + ":", count)



// Reverse number

// let num = 1234
// let reverse = 0

// while (num > 0){
//     let digit = num % 10

//     reverse = reverse * 10 + digit
//     num = Math.floor(num/10)
// }

// console.log(reverse)

// Break statement

// for (let i = 1; i <= 100; i++) {
//     if (i == 33) {
//         break;
//     }
//         console.log(i)
    

// }



// Continue statement

// for (let i = 1; i <= 10; i++) {
//     if(i == 4) {
//         continue;
// }
// console.log(i)
// }


// for (let i = 1; i <= 10; i++) {
//     if (i % 2 !==0) {
//         continue;
//     }

//     console.log(i)
// }


// menu - Driven program

// const prompt = require("prompt-sync")();
// let choice = 0

// while (choice != 5) {
//     console.log("==========Menu Driven Program==================")
//     console.log("1.Addition")
//     console.log("2.Subtraction")
//     console.log("3.Multiplication")
//     console.log("4.Division")
//     console.log("5.Exit")
//     choice = Number(prompt("Enter your choice: "))
// }


//     if (choice >= 1 && choice <= 4) {
//         let num1 = Number(prompt("Enter your number: "))
//         let num2 = Number(prompt("Enter your number: "))

//         if (choice === 1) {
//             console.log("Result =", num1 + num2)
//         }
//         else if (choice ===2) {
//             console.log("Result =", num1 - num2)
//         }
//         else if (choice === 3) {
//             console.log("Result =", num1 * num2)
//         }
//         else if (choice === 4) {
//             console.log("Result =", num1 / num2)
//         }
        
//     }

// else if (choice === 5) {
//     console.log("Thank You ! 😊")
// }

// else {
//     console.log("Invalid choice ! Please enter valid choice")
// }




