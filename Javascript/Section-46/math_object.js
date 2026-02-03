// Math.abs(x)

console.log( Math.abs( 0 )  );   //abs means absolute -ve to +ve
console.log( Math.abs( -10 )  );

// Math.sign(x)

console.log( Math.sign( -10 ) ); //to find sign
console.log( Math.sign( 0 ) );
console.log( Math.sign( 10 ) );


// Math.sqrt(x)

console.log( Math.sqrt( 25 )  ); //square root


// Math.cbrt(x)

console.log( Math.cbrt( 27 )  );  //cuberoot

// Math.pow(base, exponent)

console.log( Math.pow( 6, 3 ) ); //power

// Math.min(...values)

let arr = [1,2,3,4,5]

console.log( Math.min( ...arr, 10 ,15, 0,-1 ) );

// Math.max(...values)
console.log( Math.max( ...arr, 100, 30 ) );

// Math.random()  ///it will give random values 

let randomNum =   Math.random()*100 

console.log( randomNum.toFixed(3) );

// Math.ceil(x)

console.log( Math.ceil( 2.01 )  );  //ithuku adutha iruka value kudukum 3

// Math.floor(x)

console.log( Math.floor( 2.99 )  ); //it will give leaset value based on that

// Math.round(x)

console.log( Math.round( 2.49 ) ); //to make single value
console.log( Math.round( 2.51 ) );

// Math.trunc(x)

console.log( Math.trunc( 12.999999 ) );  //To remove decimal and return single digit
