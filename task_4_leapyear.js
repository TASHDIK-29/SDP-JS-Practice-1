function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

if (isLeapYear(2002)) {
    console.log("Yes, This is a Leap year");
} else {
    console.log("No, This is Not a Leap year");
}