/**
 * @param {string} s
 * @return {number}
 */

// Stack
// Time complexity: O(n)
// Space complexity: O(n) -> worst case
var minLength = function(s) {
    const stack = [];

    for (let i = 0; i < s.length; i++) {
        const currentChar = s[i];

        if (stack.length > 0) {
            const topChar = stack[stack.length - 1];

            if ((topChar === 'A' && currentChar === 'B') || (topChar === 'C' && currentChar === 'D')) {
                stack.pop();
            } else {
                stack.push(currentChar);
            }
        } else {
            stack.push(currentChar);
        }
    }

    return stack.length;
};