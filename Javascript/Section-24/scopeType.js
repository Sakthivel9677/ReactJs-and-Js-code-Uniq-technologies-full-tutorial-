// var - function scope or Global scope
// reference error through when the value is not there in memory
// function outerFunction(){
//     if(true){  
//         if(true){
//             var innerVar = "Hi im a vairable"
//         }
//     }
//     console.log( innerVar );   //Accessing var variable outside the block
// }
// outerFunction()

//let - block scope
//const - block scope
// function outerFunction(){
//     let newVar = "Im a variable"
//     if(true){  
//         if (true) {
//             const innerVar = "Im a Block Scoped Variable"
//         }
//         console.log( newVar );         
//         console.log( innerVar );
//     }
// }
// outerFunction()

//var - global scope

// var globalScopedVar = "Im accessible throughtout the global context"
//let blockScoped ="Im a let variable"

// console.log( window.globalScopedVar ); 
//console.log(window.blockScoped) //window UI la work panra fnction not work in node.js 
// const blockScopedVar1 = "Hi im a block scope"
// console.log( window.blockScopedVar1  ); //undefined

// function name1() {
//     var innerVar = "Im a Function Scope"
//     console.log( innerVar );
// }
// name1() //Output: Im a Function Scope

var a = 50; //Global Variable
let b = 60;
const c = 70;

function accessGlobalLocalVar(  ){
    // var a = 101; //Local Variable wh because we declare in fuction this memory is different above global  variable memory is different
    // let b = 201;
    // const c = 301;
  function innerFunction(){
    //  var a=100;
    //  let b=200;
    //  const c=300;
     console.log(a+b+c);
  }
  innerFunction()
  console.log(a+b+c);
  
  
}
accessGlobalLocalVar()   //
console.log( a + b+c ); //Output: 180



//This is scope chain first check local scope and if its not there check in outerscope and not there also it go to global scope this is called global chain
