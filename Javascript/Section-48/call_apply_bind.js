// let employee = {
//     eName : "Kesavan",
//     eSalary : 1000,
//     introYourself : function(a,b){    //objet kulla irukura nala itha method nu soluvanga
//         console.log( a + b + this.eName ); //this refer current object oru method la iukum pothu athuku veliya iruku object ah acess pananum na this keyword use pananum
//     }                                       //This is anonomus function
// }
// console.log( employee.eName );
// employee.introYourself(10,20)


// var eName = "Murugesan"

// let employee1 = {
//     eName : "Kesavan",
//     eSalary : 1000,
//     introYourself : (a,b)=>{
//         console.log( this.eName );  //this wil point out global object this.ename=undefined s only 12 undefined is given arrow funcion pointout global object this objectah point panum global na window ah va point panum let and onst block scope it will not add value to global scope
//     }
// }

// employee1.introYourself(10,20)

let person = {
    pFName: "Kesavan",
    pLName : "Murugesan"
}

let person1 = {
    pId : "UQI123",
    pFName: "Nanda",
    pLName : "Kumar",
    introYourself : function(a,b){
        console.log( this.pFName +" " + this.pLName + ( a + b ) );   //this is anonymous fuction it will point current object If you give arrow function it willmpoin global object keep in min
        return (a+b) 
    }
}

person1.introYourself.call(person, 10, 20)  //to call another object into person1 so we apply call entha objectah point panrano athu oda value than eduthukum not current object ithu than cal oda advantage
person1.introYourself.apply(person, [100, 200]) //same like call vera oru object la irukurathu than apply panrathu but ithula array la pass panrathu if we dont pass array as argument its through error

let newFun = person1.introYourself.bind(person, 500, 300) //bind means just value va hold panum it will execute both console.lo and return

console.log( newFun()  );


