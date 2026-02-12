
let intervalId
let size=50;
let check=true;
function demo()
{
    intervalId=setInterval(incrementDiv,1000);
}
function incrementDiv()
{
    if(size!=400 && check)
    {
        size+=50;
        document.getElementById("div").style.width=size;
        document.getElementById("div").style.height=size;
    }
    else{
        check=false;
        if(size!=50 && !check)
        {
            size-=50;
            document.getElementById("div").style.width=size;
            document.getElementById("div").style.height=size;
        }
        else{
            check=true;
        }
    }
}
function stop()
{
    clearInterval(intervalId);
}
function display()
{
    document.writeln("HEllo my name is anuj !!!")
}