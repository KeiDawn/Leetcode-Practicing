/**
 * @param {string} s
 * @return {boolean}
 */

// Two-pointer
// Time complexity: O(n) -> traversal array once
// Space complexity: O(1)
var isAlphaNumeric = function(c){
    return (
        (c >= '0' && c <= '9') ||
        (c >= 'a' && c <= 'z') || 
        (c >= 'A' && c <= 'Z')
    );
}

var isPalindrome = function(s) {
    let l = 0;
    let r = s.length - 1;

    while(l < r){     
        while(l < r && !isAlphaNumeric(s[l])){
            l++;
        }

        while(r > l && !isAlphaNumeric(s[r])){
            r--;
        }

        if(s[l].toLowerCase() !== s[r].toLowerCase()){
            return false;
        }
        l++;
        r--;
    }
    return true;
};



