/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function(nums) {
    let n=nums.length;
    let output=[];
    let j=0;
    let k=1;

    for(let i=0;i<n;i++)
    {
        if(nums[i]>0)
        {
            output[j]=nums[i];
            j+=2;
        }
        else
        {
            output[k]=nums[i];
            k+=2;
        }
    }
    return output;

};