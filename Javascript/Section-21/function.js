// let person1 = {
//     name1 : "John",
//     age : 40
// }

// let employeeId = true;
// let newId = employeeId || "UQI123"

// console.log( newId ); //UQI123

// function printUserName(uName="Keshav", uAge=25){   //function la use panrathu default argument nu soluvanga
//  console.log( "Hello Everyone", person1.name1, person1.age );
//     // if (uAge<40) {     
//         console.log(  `Hi ${uName}, your age is ${uAge} `  );
//     // }
// }
// printUserName("Kesavan", 40) //Output: Hi Kesavan, your age is 40
// printUserName("Murugesan", 60) //Output: Hi Murugesan, your age is 60
// printUserName("John", 30) //Output: Hi John, your age is 30
// printUserName("David")//Output: Hi David, your age is 25
// printUserName(undefined, 45)

//Return Type

// function findRectArea(l, b){
//     // console.log( "Finding Area" );
//     let condition = false
//     if(condition){
//         return l*b
//     }
//     else{
//         return null
//     }
//     // console.log( "Find Val" );
// }
// let newVal = findRectArea( 20,10 ) //200
// console.log( findRectArea(100, 50), newVal ); //Output: 5000 200

// function cubic(num){
//     console.log( num**3 );
//     return ( num**3)
//     return
// }
// let newVal = cubic(4) //64

// console.log( newVal );

//Non-return Type

function name1() {
    console.log( "Non-return type" );
    return 12
}
// name1()

let noReturn = name1()

console.log( noReturn ); //Output: Non-return type 12