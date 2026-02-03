function f1(){
    console.log( "First" );
}
function f2(){
    console.log( "Second" );
}
function f3(){
    console.log( "Third" );
}

f1();
f2();
// setTimeout( f2, 2000 )  //We can declare ()=>{}  normal ah Js aschronoyus nu soluvanga single threaded nu soluvanga
f3();

/*
 Event Loop --> 

    Micro Task Queue - First Priority
        Promise

    Macro Task Queue
        setTimeOut
        setInterval
*/