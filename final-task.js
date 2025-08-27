Problem - 01  Divide the Asset
/* Free  drinks */
/***

Free Drinks
    - Burger more than 500tk: free Coke
    - Else Coke: 30tk
*/



 let price = 400;
 if (price > 500) {
   console.log('you got free Coke');
 } else {
   console.log('pay 30tk for Coke');
}
 






Problem - 02  Cycle or  Laptop


/*BMI */
/*** 

BMI Calculator and Health Category

Create a JavaScript program that calculates the Body Mass Index (BMI)
 and assigns a health category based on the BMI value. Use nested if-else
     statements to determine the health category.

    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.

*/
let weight = 60;
let height = 1.6;
let bmi = weight / (height * height);
if (bmi < 18.5) {
  console.log('You are underweight');
} else {
  if (bmi >= 18.5 && bmi <= 24.9) {
    console.log('You are normal');
  } else {
    if (bmi >= 25 && bmi <= 29.9) {
      console.log('You are overweight');
    } else {
      console.log('You are obese');
    }
  }
}

Problem 03 - Medicine Planner

/***

Grade Calculator

Create a simple JavaScript program that takes a student's
 score as input and returns their corresponding grade based
  on the following grading scale:

    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
    F: 0-59

***/

let number = -0;
if (number >= 90 && number <= 100) {
  console.log('your grade is A');
} else if (number >= 80 && number <= 89) {
  console.log('your grade is B');
} else if (number >= 70 && number <= 79) {
  console.log('your grade is C');
} else if (number >= 60 && number <= 69) {
  console.log('your grade is D');
} else if (number >= 0 && number <= 59) {
  console.log('your grade is F');
} else {
  console.log('this is not grade number');
}

 
Problem 04 - Delete / Store 


/***

if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
*/

let myExamNumber = 30;
let yourExamNumber = -2;
if (myExamNumber >= 80) {
  if (yourExamNumber >= 80 && yourExamNumber <= 100) {
    console.log('Lets go for a Lunch');
  } else if (yourExamNumber < 80 && yourExamNumber >= 60) {
    console.log('jhankar vai told me not to  go for a lunch with you');
  } else if (yourExamNumber < 60 && yourExamNumber >= 40) {
    console.log('jhankar vai  told me not to  seen your message');
  } else if (yourExamNumber < 40 && yourExamNumber >= 0) {
    console.log('Jhankar Vai told me to block you');
  } else {
    console.log('Its not a valid number for exam');
  }
} else {
  console.log('Cry with your face buried in the pillow');
}



Problem 05 - PH Email Generator

/***

you have two numbers in two variables, called: num1, num2

now declare a variable called result. 
if num1 is bigger than num2 then result will be double of num1. if not, then the value of the variable result will be the sum of num1 and num2.

write a simple if-else. 

also, write it using ternary operator.
 */

let num1 = 50;
let num2 = 100;
let result;
if (num1 > num2) {
  result = num1 * 2;
  console.log(result);
} else {
  result = num1 + num2;
  console.log(result);
}

// //   tarnary oprator

// result =(num1>num2)?num1*2:num1+num2;
//  console.log(result)

/*
// যদি সংখ্যা জোড় হয় (even), তাহলে "Even", না হলে "Odd"
let num=11;
let result;
 result=num%2==0?"Even":"Odd";
 console.log(result);

// যদি বয়স 13-19 এর মধ্যে হয়, তাহলে "Teenager", না হলে "Not Teenager"
 let age=80;
 let result;
 result= age>=13 && age<=19?"Teenager":"Not Teenager";
  console.log(result);
// যদি নামের দৈর্ঘ্য 5 এর বেশি হয়, তাহলে "Long Name", না হলে "Short Name"
let lenght=8;
let result;
result =lenght>5? "Long Name":"Short Name";
console.log(result);

// যদি স্কোর 90+, তাহলে "Grade A", না হলে "Grade B"
let score=95;
 let result ;
 result=score>90 && score<=100 ? "Grade A":"Grade B";
 console.log(result);

// যদি টেম্পারেচার 30 ডিগ্রি বা তার বেশি হয়, তাহলে "Hot", না হলে "Cool"
let temp=20;
let result;
 result=temp>30?"hot":"cool";
 console.log(result);
*/


Problem 06 :  Current Salary ( Challenge Problem ) 


/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

let bussFare = 800;
let age = 10;
let payFare;
let discount;
if (age < 10) {
  console.log('free');
} else if (age >= 10 && age <= 26) {
  discount = (bussFare * 50) / 100;
  payFare = bussFare - discount;
  console.log(payFare);
} else if (age >= 60) {
  discount = (bussFare * 15) / 100;
  payFare = bussFare - discount;
  console.log(payFare);
} else {
  console.log(bussFare);
}
