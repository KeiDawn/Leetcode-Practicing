/**
 * @param {string[]} logs
 * @return {number}
 */

// Time complexity: O(n)
// Space complexity: O(1)
var minOperations = function(logs) {
    let depth = 0;

    for (let i = 0; i < logs.length; i++) {
        const operation = logs[i];

        if (operation === "../") {
            if (depth > 0) {
                depth = depth - 1;
            }
        } else if (operation === "./") {
            continue;
        } else {
            depth = depth + 1;
        }
    }

    return depth;
};