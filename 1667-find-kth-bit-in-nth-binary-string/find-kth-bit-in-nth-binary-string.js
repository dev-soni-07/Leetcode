/**
 * @param {number} n
 * @param {number} k
 * @return {character}
 */
var findKthBit = function(n, k) {
    if (n === 1) return "0";

    let mid = Math.pow(2, n - 1);

    if (k === mid) return "1";

    if (k < mid) {
        return findKthBit(n - 1, k);
    }

    let bit = findKthBit(n - 1, Math.pow(2, n) - k);

    return bit === "0" ? "1" : "0";
};