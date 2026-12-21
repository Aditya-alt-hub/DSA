/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    let ans=[];
    let top=0;
    let bottom=matrix.length-1;
    let left=0;
    let right=matrix[0].length-1;

    while(top<=bottom && left<=right)
    {
        //for top row traverse from left to right 
        for(let j=left;j<=right;j++)
        {
            ans.push(matrix[top][j]);

        }
        top++;

        //for right coloumn traverse from top to bottom
        for(let i=top;i<=bottom;i++)
        {
            ans.push(matrix[i][right]);
        }
        right--;

       

        if(top<=bottom)
        {
            for(let j=right;j>=left;j--)
            {
                ans.push(matrix[bottom][j]);
            }
            bottom--;
        }
        if(left<=right)
        {
            for(let i=bottom;i>=top;i--)
            {
                ans.push(matrix[i][left])
            }
            left++;
        }


        
    }
 return ans;
}

