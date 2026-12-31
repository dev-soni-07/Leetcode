
/**
 * @param {number[]} arr
 * @param {number} start
 * @return {boolean}
 */
var canReach = function(arr, start) {
    let queue = [start];
    let visited = new Set();

    visited.add(start);

    while (queue.length > 0) {
        let index = queue.shift();

        if (arr[index] === 0) {
            return true;
        }

        let forward = index + arr[index];
        let backward = index - arr[index];

        if (forward < arr.length && !visited.has(forward)) {
            visited.add(forward);
            queue.push(forward);
        }

        if (backward >= 0 && !visited.has(backward)) {
            visited.add(backward);
            queue.push(backward);
        }
    }

    return false;
};
