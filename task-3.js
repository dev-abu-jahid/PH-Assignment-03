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

 
