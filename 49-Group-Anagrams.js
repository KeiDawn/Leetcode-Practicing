/**
 * @param {string[]} strs
 * @return {string[][]}
 */

// Array-based hash table
// Time complexity: O(m*n) -> m strings + n chars
// Space complexity: O(m*n) total (Auxiliary: O(m) -> Map stores m distinct keys)
var groupAnagrams = function(strs) {
    const res = {};

        for(const s of strs){
            const count = new Array(26).fill(0);
            for(const c of s){
                count[c.charCodeAt(0) - 'a'.charCodeAt(0)] += 1;
            }

            const key = count.join(',');

            if(!res[key]){
                res[key] = [];
            }
            res[key].push(s);
        }
    
        return Object.values(res);
};