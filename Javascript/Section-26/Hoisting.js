//Variable Declaration Hoisiting

/* Before Code Execution - Declaration will come at top
var a
let b
const c
sample(){
}
let sample1
*/

// Actual Execution Starts
//var a  -- decleration only go on top
//let b
//const c  // let const have temperalzone epa value define pani initialize panutha apa than value ah temperal zone la iruthu release panum
console.log( a );

var a = 10;

console.log( a );

console.log( b );
let b = 20;

console.log( b );

console.log( c );
const c = 30;
console.log( c );

//Function Declaration
//Named function only hoisting possibile but in all other functin its not possibile
//sample() -while run g on top this declaration
sample();

function sample(){
    console.log( "IM in" );
}

// let sample1
// var sample1
console.log( sample1 );  //variable ah function matri call pana type error throw panum //ilatha variable ah cal pana reference  error throw panum
sample1()

// var sample1 = function(){
//     console.log( "Am i accessible" );
// } // Type Error


let sample1 = function(){
    console.log( "Am i accessible" );
} // Reference Error

sample1()


//var and named function only hoisting happens not for others