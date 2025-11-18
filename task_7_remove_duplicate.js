var numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];

var ans = [];

for (var i = 0; i < numbers.length; i++) {
  if (!ans.includes(numbers[i])) {
    ans.push(numbers[i]);
  }
}

console.log(ans);