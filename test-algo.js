/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (str) {
    let result = "";
    const n = str.length;

    // Sizes from n → 1
    for (let size = n; size > 0; size--) {
        for (let start = 0; start <= n - size; start++) {
            const slice = str.substring(start, start + size);
            if (isPalindrome(slice)) {
                return slice; // stop early if callback returns false
            }
        }
    }

    return result;
};

function isPalindrome(word) {
    for (let i = 0; i < Math.floor(word.length / 2); i++) {
        if (word[i] != word[word.length - 1 - i]) {
            return false;
        }
    }
    return true;
}


console.log(longestPalindrome("cbbd"));
console.log(longestPalindrome("bb"));