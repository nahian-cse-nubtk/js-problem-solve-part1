//function in the object
const math ={
    min1: function(num1,num2){
        return Math.min(num1,num2);
    }
}
console.log(math.min1(41,32));

//find min from numbers
const min = Math.min(23,33,44,45,56,65,77,87,29,30);
console.log(min);

//find max from numbers

const max = Math.max(32,56,74,94,40,30,32,22,33,89);
console.log(max);

//value of PI using function
console.log(Math.PI);

//Absolute value |-5| = 5
console.log(Math.abs(5-10));

//find round figure of the fraction
console.log(Math.round(2.25));
console.log(Math.round(2.85));
console.log(Math.round(2.50));
console.log(Math.round(2.49));

//find lower value of the fraction

console.log(Math.floor(2.85));

//find the lower value of the fraction

console.log(Math.ceil(2.0001));

//both floor and celi function will remove the fraction and will give output as the integer

console.log(Math.random());
//this function will give output ar random between the numbers 0 and 1;

console.log(Math.random()*10);
//10 er modha kono akta number asbe randomly

console.log(Math.round((Math.random()*10)));


