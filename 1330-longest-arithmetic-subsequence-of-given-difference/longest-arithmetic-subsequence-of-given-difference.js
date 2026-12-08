
/**
 * @param {number[]} arr
 * @param {number} difference
 * @return {number}
 */
var longestSubsequence = function(arr, difference) {
    const dp = new Map();
    let maxLength = 0;

    for (const num of arr) {
        const prev = num - difference;

        const length = (dp.get(prev) || 0) + 1;

        dp.set(num, length);

        maxLength = Math.max(maxLength, length);
    }

    return maxLength;
};
