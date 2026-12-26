/**
sum * @return {number}
 */
var maxSubArray = function(nums) {
    let n=nums.length;
    let sum=0;
    let maxSub=-Infinity

    for(let i=0;i<n;i++)
    {
        sum+=nums[i];

        maxSub=Math.max(sum,maxSub)

        if(sum<0)
        {
            sum=0;
        }
    }

    return maxSub;
};