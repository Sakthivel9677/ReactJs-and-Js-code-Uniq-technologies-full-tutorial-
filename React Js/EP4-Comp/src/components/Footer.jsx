import React from 'react'

class Footer extends React.Component {
    render(){

      console.log( this.props );
      
      return(
        <footer>
            <h2> Footer </h2>
        </footer>
      )
    }
}

export default Footer;

//render method mandatory react class component la we can say function component la return panrathu maathiri render method la return panrom
//footer tag is semantic tag like header,nav,section etc
//this.props to access the props passed from parent component this point out current object
//oru cmponent la iru thu inoru data va pass panrathu than proper
