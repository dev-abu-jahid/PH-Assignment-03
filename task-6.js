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
