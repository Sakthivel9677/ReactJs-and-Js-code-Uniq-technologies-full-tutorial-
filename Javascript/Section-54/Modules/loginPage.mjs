//Named Export-multiple value we can export multiple data we can export definiletly importing we want to use object literal {} while receiving for named export

// export let loginData = {
//     uName : "Kesavan",
//     uRole: "Developer"
// }
export let newEmployeeId = "UQI12345"

let loginData = {
    uName : "Kesavan",
    uRole: "Developer"
}

export function loginInfo() {
    console.log( loginData  );  
}