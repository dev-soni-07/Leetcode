
/**
 * @param {number} upper
 * @param {number} lower
 * @param {number[]} colsum
 * @return {number[][]}
 */
var reconstructMatrix = function(upper, lower, colsum) {
    const n = colsum.length;

    const top = new Array(n).fill(0);
    const bottom = new Array(n).fill(0);

    const total = colsum.reduce((sum, val) => sum + val, 0);

    if (total !== upper + lower) {
        return [];
    }

    for (let i = 0; i < n; i++) {
        if (colsum[i] === 2) {
            top[i] = 1;
            bottom[i] = 1;

            upper--;
            lower--;
        }
    }

    if (upper < 0 || lower < 0) {
        return [];
    }

    for (let i = 0; i < n; i++) {
        if (colsum[i] === 1) {
            if (upper > 0) {
                top[i] = 1;
                upper--;
            } else if (lower > 0) {
                bottom[i] = 1;
                lower--;
            } else {
                return [];
            }
        }
    }

    if (upper !== 0 || lower !== 0) {
        return [];
    }

    return [top, bottom];
};
