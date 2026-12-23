
/**
 * @param {number[]} stones
 * @return {number[]}
 */
var numMovesStonesII = function(stones) {
    stones.sort((a, b) => a - b);

    let n = stones.length;

    let maxMoves = Math.max(
        stones[n - 2] - stones[0],
        stones[n - 1] - stones[1]
    ) - (n - 2);

    let minMoves = n;

    let left = 0;

    for (let right = 0; right < n; right++) {
        while (stones[right] - stones[left] + 1 > n) {
            left++;
        }

        let count = right - left + 1;

        if (count === n - 1 && stones[right] - stones[left] === n - 2) {
            minMoves = Math.min(minMoves, 2);
        } else {
            minMoves = Math.min(minMoves, n - count);
        }
    }

    return [minMoves, maxMoves];
};
