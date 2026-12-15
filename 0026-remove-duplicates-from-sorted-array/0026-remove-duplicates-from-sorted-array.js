/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let n=nums.length;
    let k=0;
    for(let i=0;i<n;i++)
    {
        if(nums[k]!=nums[i])
        {
            k++;
            nums[k]=nums[i];
        }
    }
    return k+1;
};