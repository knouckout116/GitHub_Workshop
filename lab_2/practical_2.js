let n = parseInt(prompt("Enter a number :"));
let fact = 1,i=1;
while(i<=n)
{
    fact*=i;
    i++;
}
document.writeln("fact of ",n," : ",fact);