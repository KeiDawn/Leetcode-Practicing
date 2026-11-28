/**
 * @param {number[]} nums
 * @return {number[]}
 */

// Division
// Time complexity: O(n)
// Space complexity: O(n)
var productExceptSelf = function(nums) {
    let prod = 1;
    let zeroCount = 0;

    for (let num of nums) {
        if (num !== 0) {
            prod *= num;
        } else {
            zeroCount++;
        }
    }

    if (zeroCount > 1) {
        return Array(nums.length).fill(0);
    }

    const res = new Array(nums.length);
    for (let i = 0; i < nums.length; i++) {
        if (zeroCount > 0) {
            if (nums[i] === 0) {
                res[i] = prod;
            } else {
                res[i] = 0;
            }
        } else {
            res[i] = prod / nums[i];
        }
    }

    return res;
};


// Prefix and Suffix
// Time complexity: O(n)
// Space complexity: O(n)
// var productExceptSelf = function(nums) {
//     const res = new Array(nums.length).fill(1);

//         for(let i = 1; i < nums.length; i++){
//             res[i] = res[i-1]*nums[i-1];
//         }

//         let postfix = 1;

//         for(let i = nums.length - 1; i >= 0; i--){
//             res[i] *= postfix;
//             postfix *= nums[i];
//         }
//         return res;
// };