import "./App.css";
import {Fragment} from 'react'

// function user(){
//   return "Kesavan",456,true
// }

// console.log( user() ); //it will return last value only in vanilla js not return multiple values this for example only

let author = "Kesavan"

let isLogged = false;

function App(props) {
  console.log( props );
  
  return (
    <Fragment>
      <h1 style={ { backgroundColor: "red", color:"white" } } > React JSX </h1>
      <label htmlFor="user">UserName:</label>
      <input id="user" type="text"/>
      <p> { author } </p>
      {
        isLogged && <p> Welcome to Our Website </p>
      }
      {/* <button onClick={newFun} ></button> */}
    </Fragment>,

    <>
      <h1> Next Episode - Component </h1>
    </>
  );
}

export default App;

//coponent is  function or method reuse pana than modules konduvanthanga import /export muliyama

// one module we have one default file eg:export default App

//multiple module we have named export eg: export  {Header,Footer,Content}

//In html css-we give class but in react we give className for innline styling 

//in html for attribute we use for but in react we use label htmlFor

//in react jsx we can use js expressions inside curly braces

//react nu varum pothu they use property not metioned attributes

//jsx allow only one parent element so we can use fragment or empty tags <> </> to overcome this
//conditional rendering using && operator

//fragment without adding extra node to the DOM to avoid unnecessary divs each component if we create more div it create more element node and its affect prformance of application so we use fragment to avoid unncessary element nodes
//to make your application faster if we use have more component neiya component iukum potu 50 times we use more div tevai ikama memorythan use agum apram performance increase agum if we use fragment it will make applicatin little faster

//event handling in react using onClick,onChange etc attributes

//props- properties used to pass data from parent component to child component

//<React.Fragment> </React.Fragment> is same as <></> both are used to wrap multiple elements without adding extra nodes to the DOM -import React, { Fragment } from 'react';

//Destructuring-import {Fragment} from 'react'

//props is read only we cannot modify props inside child component if we want to modify we have to use state

//Fragment will accept key={1} attribute but <> </> will not accept any attribute

