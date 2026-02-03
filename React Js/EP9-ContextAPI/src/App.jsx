import Header from "./components/Header";
import Footer from "./components/Footer";
import Content from "./components/Content";
import { createContext, useState } from "react";

//export module not worki inside function so outside la export panrom
//first create context
export let UserContext = createContext();

function App() {
  let [user, setUser] = useState({
    uName: "Kesavan",
    age: 35,
    email: "abc@gmail.com",
  });


  // let UserContext = createContext();
  // console.log( UserContext );

  return (
    //second step provider use panrathu
    <UserContext.Provider  value={ {user} } >
      <div className="app">
        <Header  />
        <Content user = {user} />
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;


//provider to rpovide data

