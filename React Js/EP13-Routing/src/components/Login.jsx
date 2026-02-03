import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
//useParams hook is used to read the URL parameters particular to this route
//{newUser} is destructured from useParams to get the value of the URL parameter named newUser
const Login = () => {

  let {newUser} = useParams()
  let navigate = useNavigate();
  
  let handleNavigate = () => {
    navigate("/")
  }

  return (
    <div>
      Login - {newUser}
      <button onClick={ handleNavigate }> Move to Home </button>
    </div>
  )
}

export default Login