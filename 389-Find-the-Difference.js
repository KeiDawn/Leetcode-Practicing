/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */

// Hash map
// Time complexity: O(n)
// Space complexity: O(1) -> fix-sized
var findTheDifference = function(s, t) {
    const count = new Map();

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (count.has(char)) {
            count.set(char, count.get(char) + 1);
        } else {
            count.set(char, 1);
        }
    }

    for (let i = 0; i < t.length; i++) {
        const char = t[i];
        if (!count.has(char) || count.get(char) === 0) {
            return char;
        } else {
            count.set(char, count.get(char) - 1);
        }
    }
};

// Array-based hash table
// Time complexity: O(n)
// Space complexity: O(1) -> fix-sized
// var findTheDifference = function(s, t) {
//     const count = new Array(26).fill(0);

//     for (let i = 0; i < s.length; i++) {
//         const index = s.charCodeAt(i) - 97; 
//         count[index] = count[index] + 1;
//     }

//     for (let i = 0; i < t.length; i++) {
//         const index = t.charCodeAt(i) - 97;
//         if (count[index] === 0) {
//             return t[i];
//         } else {
//             count[index] = count[index] - 1;
//         }
//     }
// };