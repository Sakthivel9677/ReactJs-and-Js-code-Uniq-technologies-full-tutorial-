import { Component } from 'react'

let user = { id:1, compo : "Class" }

let {id, compo} = user   //destructuring we can call compo directly  not to give user.combo we give compo

//atha matri than mela kudutrukanga instead of giving react.component destructure that component  import extends componet



export default class Content extends Component {
  render() {
    return (
      <div>Content</div>
    )
  }
}

//es7react snippet extension use panrathu class component create panrathu ku

//rafce-react arrow function component export panrathu ku  -->default export

//rafc-react arrow function component export panrathu ku  -->named export annonomus function

//named export content kuduthu cal panrath nala import { Content } from './components/Content.jsx' la import panrom

//rcc-react class component export panrathu ku -->import { Component } from 'react' than class component create panrom

// enna meaning {} apdina destructure paniirukanga react.component la irukura component ah eduthu varam







