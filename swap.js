let a = 7;
let b = 5;
console.log(a,b);

// we will see an impossible case

// a=b;
// b=a;
// console.log(a,b);

//now swap using third variable temp
const temp = a;
a=b;
b=temp;
console.log(a,b);

//Array Destructuring

let x = 6;
let y = 8;
console.log(x,y);

[x,y]=[y,x];
console.log(x,y);