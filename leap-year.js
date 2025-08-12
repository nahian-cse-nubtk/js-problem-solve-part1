//....general leap year finding system

function isLeapYear(year){
    if(year%4==0)
    {
        return true;
    }
    else
    {
        return false;
    }
}
const leapYearCheck = isLeapYear(2020);
if(leapYearCheck==true)
{
    console.log('The year is leapyear');
}
else
{
    console.log('The year is not leapyear');
}

// right and logical leap year finding system

function isLeapYear2(year){
    if(year%100 !==0 && year%4===0)
    {
        return true;
    }
    else if(year%100===0 && year%400===0)
    {
        return true;
    }
    else
    {
        return false;
    }
}
const isLeapYear3 = isLeapYear2(2053);
const isLeapYear4 = isLeapYear2(2056);
console.log(isLeapYear3,isLeapYear4);