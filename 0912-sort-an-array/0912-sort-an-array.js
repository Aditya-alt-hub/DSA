/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function(nums) {
    let n=nums.length;
    if(n<=1)
    {
        return nums;
    }

    //divide array into two parts
    let mid=Math.floor(n/2);

    let left=nums.slice(0,mid);
    let right=nums.slice(mid);

    //recursively sort both halves
    left=sortArray(left);
    right=sortArray(right);

    return merge(left,right);
};

function merge(left,right)
{
    let ans=[];
    //for left;
    let i=0;
    //for right
    let j=0;

    while(i<left.length&&j<right.length)
    {
        if(left[i]<=right[j])
        {
            ans.push(left[i]);
            i++;
        }
        else
        {
            ans.push(right[j])
            j++;
        }
    }

    while(i<left.length)
    {
        ans.push(left[i]);
        i++;
    }
    while(j<right.length)
    {
        ans.push(right[j])
        j++;
    }

    return ans;


}