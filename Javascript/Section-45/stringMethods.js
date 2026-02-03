// charAt

// let str = "Hello World"

// console.log( str.charAt( str.length-1 ) );  //To find charctyer of string


// charCodeAt

// let str1 = "JAvscript"

// console.log( str1.charCodeAt(5) );  //To return unicode value ascii value both charat and charcodeat not take negative value it take nan

// concat

// let newStr = str.concat(" ",str1)

// console.log( newStr );


// includes
// let str2 = "Single Threaded"

// // console.log( str2.includes("i",1) );  //To pass the value and check whether it as or not it returns boolean value based on index value it chcks
// console.log( str2.includes("j") );

// indexOf

// let newStr1 = "Kesavan"

// console.log( newStr1.indexOf("a", 4) ); //Left to Right


// lastIndexOf

// let newStr1 = "Kesavan"

// console.log( newStr1.lastIndexOf("a", 5) );  //Search on Right To Left  from L to R it search on Reverse

// repeat

// let newStr = "Javascript"

// console.log( newStr.repeat(3) );   /It will repeat value based on seconds

// replace / replaceAll

// let str = "Js is a Script lang - Js"

// console.log( str.replace("Js", "Javascript") );  //we can choose string and replace it will replace only first js oly
// console.log( str.replaceAll("Js", "Javascript") ); //it will replace all

// slice

// let newStr = "Single Thread"

// console.log(  newStr.slice(3) );
// console.log(  newStr.slice(3,8) );
// console.log( newStr.slice(-3) );
// console.log(  newStr.slice(-3,-1) ); // ( -3, -2 )   why here -2 n-1=-1-1 so only -2

// substring & substr

// let newStr1 = "Single Thread"

// console.log( newStr1.substring(3) );
// console.log( newStr1.substring(3,8) );
// console.log( newStr1.substring(-3) );  //here negative la value kudutha 0 la than start agum
// console.log( newStr1.substring( 8,0  ) );

// Split

// let words = "My Name is Iron-Man"

// console.log( words.split(" " ) );     // each character split into array
// console.log( words.split(" ", 3 ) );
// console.log( words.split("-") );
// console.log( words.split("-", 1) );

// startsWith

let words = "  My Name is Iron-Man  "
// console.log( words.startsWith("M") );
// console.log( words.startsWith("N", 3) );
// console.log( words.startsWith("N", 4) );
// console.log( words.startsWith("Name", 3) );

// endsWith

console.log( words.endsWith( "n", words.length ) );
console.log( words.endsWith( "Iron",  15 ) );  //it will point position starts with point number index

// toLowerCase

console.log( words.toLowerCase() );

// toUpperCase
console.log( words.toUpperCase() );

// trim

console.log( words.trim()  );

// trimStart / trimLeft

console.log( words.trimLeft() );
console.log( words.trimStart() );  //It remove space only on left 

// trimEnd / trimRight

console.log( words.trimRight() );
console.log( words.trimEnd() );
