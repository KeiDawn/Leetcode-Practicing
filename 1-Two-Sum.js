/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

// Hash map (one-pass)
// Time complexity: O(n)
// Space complexity: O(n)
var twoSum = function(nums, target) {
    const indices = new Map();

       for(let i = 0; i< nums.length; i++){
            const diff = target - nums[i];
            if(indices.has(diff) && indices.get(diff) != i){
                return [indices.get(diff),i];
            }

            indices.set(nums[i],i);
       }
       return [];
};