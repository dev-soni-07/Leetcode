
/**
 * @param {string} s
 * @return {number}
 */
var beautySum = function(s) {
    let result = 0;

    for (let i = 0; i < s.length; i++) {
        let freq = new Array(26).fill(0);

        let maxFreq = 0;

        for (let j = i; j < s.length; j++) {
            let index = s.charCodeAt(j) - 97;

            freq[index]++;

            maxFreq = Math.max(maxFreq, freq[index]);

            let minFreq = Infinity;

            for (let k = 0; k < 26; k++) {
                if (freq[k] > 0) {
                    minFreq = Math.min(minFreq, freq[k]);
                }
            }

            result += maxFreq - minFreq;
        }
    }

    return result;
};
