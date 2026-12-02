const fibonacci = function(number) {
    let a = 1;
    let b = 0;
    if (number <= 0 || typeof(number) != "number" || Number.isNaN(number)) {
        return "OOPS";
    } else {
        for (let i = 2; i <= number; i++) {
            let cur = a + b;
            b = a;
            a = cur;
        }
        return a;
    }
};

// Do not edit below this line
module.exports = fibonacci;
