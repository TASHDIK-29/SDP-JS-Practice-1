function monthlySavings(payments, cost) {
    if (typeof payments != "array" && typeof cost != 'number') {
        return "invalid input";
    }

    var totalEarning = 0;

    for (var i = 0; i < payments.length; i++) {
        if (payments[i] >= 3000) {
            totalEarning += (payments[i] - (payments[i] * .2));
        } else {
            totalEarning += payments[i];
        }
    }

    if (totalEarning >= cost) {
        return totalEarning - cost;
    } else {
        return "earn more";
    }
}

console.log(monthlySavings([1000], 1000));