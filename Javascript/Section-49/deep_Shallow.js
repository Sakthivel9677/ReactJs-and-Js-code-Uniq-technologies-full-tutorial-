//Deep Copy

// let a = 10;
// let b = a;

// a = 20;

// console.log( a,b );

// let obj1 = {
//     name1 : "Murugesan",
//     roloe : "Developer"
// }

// let obj2 = { ...obj1 } //if you give {} like this it will give seperate object

// obj2.name1 = "Kesavan"

// console.log( obj1, obj2 );

//Object - Shallow Copy

// let person = {
//     name1 : "Johny",
//     role : "Youtuber",
//     hobbies : {
//         cricket : "t20 player",
//         football : "60 mins"
//     }
// }

//Deep Copy
// let person2 = { ...person, hobbies : { ...person.hobbies }  } // to make copy of indepent objet of reference hobbies with spread operator we can chieve deep copy two are being independent copies

// // let person3 = JSON.stringify( person ) //object ah string ah matha than stringfy to convert json format this help to convert normal object into stringfy means json

// let newObj = JSON.parse( JSON.stringify( person ) )  //normal string la irukuratha normal object ah mathum json to object

// person.role = "Video Creator"  //It will not affect the spreadoperator because it take copy

// person.hobbies.cricket = "ODI Player"  //It is a reference type It will change two objects it is a shallow copy

// console.log( person, person2 );


// console.log( newObj );

//Array - Shallow Copy

let arr = [1,2,3,[4,5,6]]

let arr1 = [ ...arr  ]

//Deep Copy
let newArr = JSON.parse (JSON.stringify( arr  ))

arr[0] = "One"
arr[3][0] = "Four"

newArr[3][1] = "Five"

console.log( arr, arr1 );
console.log(  newArr );








