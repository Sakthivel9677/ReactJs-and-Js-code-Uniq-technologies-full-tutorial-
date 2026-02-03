fetch("https://fakestoreapi.com/users/abcd")
  .then((response) => {
    if( !response.ok ){
        throw new Error( "Data Not Found" )
    }
    return response.json();  //to convert geting response into object we use this
  })
  .then((data) => {
    console.log(data);
  })
  .catch( (error)=>{  
    console.log( error.message );
   } )

//JSON-Javascript Object Notation same like js object browser js than understand panikum so atha cionvert panikalam
//xml is outdated 
async function fetchData(){

    try{

       let responce = await fetch("https://fakestoreapi.com/users",{
        method : "PUT"
       })

       if( !responce.ok ){
          throw new Error( "Data Not found" )
       }   //if ku apram oru data kuduthingana athu else mathri than act agum
        let data = await responce.json()   //convert to normal js it return promise so we use await  
        console.log( data[0] );      
    }
    catch(error){
        console.log( error.message );
        
    }

}
fetchData()
