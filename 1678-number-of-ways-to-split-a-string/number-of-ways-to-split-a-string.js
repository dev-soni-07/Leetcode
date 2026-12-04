
/**
 * @param {string} s
 * @return {number}
 */
var numWays = function(s) {
    const MOD = 1000000007;
    let ones = 0;

    for (let char of s) {
        if (char === '1') ones++;
    }

    if (ones % 3 !== 0) return 0;

    if (ones === 0) {
        let n = s.length;
        return ((n - 1) * (n - 2) / 2) % MOD;
    }

    let target = ones / 3;
    let first = 0;
    let second = 0;
    let count = 0;

    for (let char of s) {
        if (char === '1') count++;

        if (count === target) first++;
        else if (count === target * 2) second++;
    }

    return (first * second) % MOD;
};
