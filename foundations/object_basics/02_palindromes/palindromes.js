const palindromes = function (word) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let clean = word.toLowerCase()
        .split("")
        .filter((item) => chars.includes(item))
        .join("");
    
    let reversed = clean.split("").reverse().join("");
    return clean === reversed;
};

// Do not edit below this line
module.exports = palindromes;
