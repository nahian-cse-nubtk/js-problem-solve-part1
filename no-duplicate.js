const briyaniKhor = ['saiful','adiba','abdulla','mamun','saikot','saikot','santo','urmi','santo'];

function noDuplicate(array){
    const unique = [];
    for(const iteam of array){
        if(unique.includes(iteam)===false){
            unique.push(iteam);
        }
    }
    return unique;
}
const numbers = [23,24,15,23,14,24,19,29,13,29];
const uniqueArray = noDuplicate(briyaniKhor);
const uniqueArray1 = noDuplicate(numbers);
console.log(uniqueArray);
console.log(uniqueArray1);