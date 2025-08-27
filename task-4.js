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
