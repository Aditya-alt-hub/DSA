/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let n=nums.length;
    nums.sort((a,b)=>a-b);

    let freq=1;

    for(let i=1;i<n;i++)
    {
        if(nums[i]==nums[i-1])
        {
            freq++;
        }
        else
        {
            freq=1;
        }

        if(freq>n/2)
        {
            return nums[i];
        }
    }
    return nums[0];
    
};