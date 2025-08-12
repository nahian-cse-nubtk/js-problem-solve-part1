//find the average of the given some odd numbers

function oddaverage(numbers)
{
    const odds = [];
    for(const number of numbers){
        if(number%2===1)
        {
            odds.push(number);
        }
    }
    let sum = 0;
    for(const odd of odds)
    {
        sum = sum + odd;
    }
    const count = odds.length;
    const avg = sum/count;
    return avg;
}
const someNumbers = [23,34,22,67,99,10,12,13,65,88,90,33,31,71];

const average = oddaverage(someNumbers);
console.log('The average of the odd numbers is: ',average);