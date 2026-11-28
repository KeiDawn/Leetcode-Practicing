/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */

// Brute force
// Time complexity: O(m*n) -> n = nums1.length && m = nums2.length
// Space complexity: O(1)
var nextGreaterElement = function(nums1, nums2) {
    const result = [];

    for (let i = 0; i < nums1.length; i++) {
        const target = nums1[i];
        let index = -1;

        for (let j = 0; j < nums2.length; j++) {
            if (nums2[j] === target) {
                index = j;
                break;
            }
        }

        let nextGreater = -1;
        for (let k = index + 1; k < nums2.length; k++) {
            if (nums2[k] > target) {
                nextGreater = nums2[k];
                break;
            }
        }

        result.push(nextGreater);
    }

    return result;
};

// Monotonic Stack
// Time complexity: O(m + n) -> traverse nums1 + nums2
// Space complexity: O(m) -> (subset) n = nums1.length <= m = nums2.length 

// var nextGreaterElement = function(nums1, nums2) {
//     const nextGreaterMap = new Map();
//     const stack = [];

//     for (let i = 0; i < nums2.length; i++) {
//         const current = nums2[i];

//         while (stack.length > 0 && current > stack[stack.length - 1]) {
//             const smallerNum = stack.pop();
//             nextGreaterMap.set(smallerNum, current);
//         }

//         stack.push(current);
//     }

//     const ans = [];
//     for (let i = 0; i < nums1.length; i++) {
//         const num = nums1[i];
//         if (nextGreaterMap.has(num)) {
//             ans.push(nextGreaterMap.get(num));
//         } else {
//             ans.push(-1);
//         }
//     }

//     return ans;
// };