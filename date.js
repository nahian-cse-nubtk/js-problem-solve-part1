// here we will see some date ralated things

const today = new Date();
console.log(today);
//return today's my device current date and time

const date = new Date('2042-10-19');
console.log(date.getMonth());
//getMonth() returns the month index of the date. That is started from 0 and end 11;

console.log(date.getDay());
// Returns an integer from 0 to 6.
// 0 → Sunday
// 1 → Monday
// 2 → Tuesday
// 3 → Wednesday
// 4 → Thursday
// 5 → Friday
// 6 → Saturday
// getDay() function return the index of the day.

// now we will pass the index of the date

const specificDate = new Date(2031,0,26);
console.log(specificDate);

specificDate.setMonth(9);
console.log(specificDate);

console.log(specificDate.toLocaleString('en-GB'))

// it gives the human readable format