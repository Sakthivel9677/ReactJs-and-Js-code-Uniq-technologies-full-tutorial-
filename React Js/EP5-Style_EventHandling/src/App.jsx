import Header from "./components/Header"
import Footer from "./components/Footer"
import  Content  from "./components/Content"

function App() {

  let user = "Kesavan"

  return (
    <div className="app">
      <Header  user = {user} />
      <Content/>
      <Footer user = "Murugesan"/>
    </div>
  )
}

export default App


//default export la import panrathu ku import component from 'path' apdinu panrom
//named export la import panrathu ku import { component } from 'path' apdinu panrom