var friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];

var ans = '';

for (var i = 0; i < friends.length; i++) {
    if (ans.length < friends[i].length) {
        ans = friends[i];
    }
}

console.log(ans);