// let str = "45";
// let num = 100;

// console.log( str + num ); // "45" + 100 = "45100"
// console.log( typeof (str + num) ); // String

//String 

// console.log( "Hi" + true ); // "Hitrue"
// console.log( "Hi" + undefined ); // "Hiundefined"
// console.log( "Hi" + null ); // "Hinull"
// console.log( "Hi" + [1,2] ); // "Hi1,2"
// console.log( "Hi" + {} ); // "Hi[object Object]"

//String + anything === anything + string

//Number

// console.log(  10 + false  ); // 10 + 0 = 10

// true - 1, false - 0

// console.log( 10 + undefined ); // NaN - Not A Number
// console.log( 10 + null ); // 10 + 0 -- 10
// console.log( 10 + [1,2] ); // 10 + "1,2" = "101,2"
// console.log( typeof( 10 + [1] )); // "101" -- String
// console.log(  10 + {} ); // 10 + "[object Object]" = "10[object Object]"
// console.log( typeof (10 + '' ) ); // "10" -- String

//Boolean

// console.log( 10  + true ); // 10 + 1 = 11
// console.log( true + undefined ); //Nan
// console.log( true + null ); // 1 + 0 == 1

// console.log(  10 == '10'  ); // true

// console.log(   10 - 'abc'  ); // NaN
// console.log( 10 - '' ); // 10 - 0 = 10


//Explicit Conversion


// console.log( 10 + Number( "10" )  ); // 20
console.log( Number( "" ) ); // 0
// console.log( Number( "abc" ) ); // NaN
// console.log( Number( false ) ); // 0
// console.log(  Number( undefined ) ); // NaN
// console.log(  Number( [1,2] ) ); // NaN
// console.log(  Number( {} ) ); // NaN

// console.log( Boolean( "" )  ); // false
// console.log( Boolean( "123" )  ); // true

// console.log( Boolean( -10 )  ); // true
// console.log( Boolean( 0 )  ); // false
// console.log( Boolean( undefined )  ); // false
// console.log( Boolean( null )  ); // false
// console.log( Boolean( [1] ) ); // true
// console.log( Boolean( {} ) ); // true

// console.log( Boolean( Infinity ) ); // true
// console.log( Boolean( -Infinity ) ); // true
// console.log( Boolean( NaN ) ); // false

// console.log( String() ); // ""

// console.log(  "bg" > "bb" ); // true

let a = 10;

console.log( window.a ) // 10
