const sumAll = function(min, max) {
    if (!Number.isInteger(min) || !Number.isInteger(max) || min < 0 || max < 0) {
        return "ERROR"
    }
    else if (min < max) {
        let total = 0;
        for (let i = min; i <= max; i++) {
            total += i;
        }
        return total;
    }
    else if (min > max) {
        let total = 0;
        for (let i = max; i <= min; i++) {
            total += i;
        }
        return total;
    }
};

// Do not edit below this line
module.exports = sumAll;
