// stack - to store primitive values
// heap  - to store array, object, function

/*  Call By Value

    Stack (Before Modification):

    | Address | Variable | Value |
    |---------|----------|-------|
    | 0x100   |    x     |   10  |
    | 0x104   |    y     |  x = 10  |

    Stack (After Modification):

    | Address | Variable | Value |
    |---------|----------|-------|
    | 0x100   |    x     |   10  |
    | 0x104   |    y     |   20  |
    
*/

let x = 10;

let y = x;  

// x = 20;//it will not afect original value after modification it will not afect orihginal value only for primitiva values it will not affect original value
y=20;

console.log( x , y );

