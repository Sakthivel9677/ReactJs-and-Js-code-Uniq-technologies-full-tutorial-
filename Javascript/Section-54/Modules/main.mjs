// import { loginData as newPerson  } from "./loginPage.mjs"; //alias as //named export we cannot directly change name we use as to change name but default export we can directly change
// import personObject from "./signUpPage.mjs";
import {newEmployeeId, loginInfo} from './loginPage.mjs'
import signUpInfo from './signUpPage.mjs'

function application(){
   // console.log( newPerson  );
   // console.log( personObject );
   console.log( newEmployeeId );
   loginInfo();
   signUpInfo(); 
}
application()


//mjs meaning---->module js
