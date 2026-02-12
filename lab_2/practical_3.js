let n = parseInt(prompt("Enter a number :"));
let a=0,b=1;
let ans=0;
for(let i = 0; i<n;i++)
{
    document.writeln(a," ");
    ans=a+b;
    a=b;
    b=ans;
}
