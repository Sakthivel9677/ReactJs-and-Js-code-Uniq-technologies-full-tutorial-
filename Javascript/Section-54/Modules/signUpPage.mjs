//Default Export - you dont need {} object literal while importing you can directly imported

let signUpData = {
    uName : "Johny",
    uEmail : "abc@gmail.com",
    age : 45
}

// export default signUpData;

export default function signUpInfo(){
    console.log( signUpData  );    
}



//one module we have only one default module and one default data