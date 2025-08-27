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
