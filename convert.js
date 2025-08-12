//12 inch = 1 feet
//1 inch = 1/12feet
//problem: convert inch to feet
function inchToFeet(inch)
{
    const feet = inch/12;
    return feet;
}

const shuvoHeight = inchToFeet(75);
console.log(shuvoHeight);

//we want to show the result into the feet and inch format

function inchToFeet2(inch){
    const feetFraction = inch/12;
    const remainingInch = inch%12;
    const feetNumber = parseInt(feetFraction);
    const result = feetNumber + ' feet '+ remainingInch+ ' inch';
    return result;
}
const nahianHeight =inchToFeet2(77);
console.log("heighi of nahian",nahianHeight);

// now we convert mile to kilometer

function mileToKilometer(mile)
{
    const kilo = mile*1.60934;
    return kilo;
}
const kilometer = mileToKilometer(12);
console.log('Kilometer',kilometer);

//miles to kilometer

function kiloToMiles(kilo)
{
    const mile = kilo * 0.621371;
    return mile ;
}
const miles = kiloToMiles(12);
console.log('Miles :',miles);
