import Header from "./components/Header"
import Footer from "./components/Footer"
import  Content  from "./components/Content"

function App() {

  let user = "Kesavan"

  return (
    <>
      <Header  user = {user} />  //user key ={user} value pass pananum
      <Content/>
      <Footer user = "Murugesan"/>
    </>
  )
}

export default App


//content.jsx - import { Component } from 'react' kuduka venam because it is in default export so import component from react is fine