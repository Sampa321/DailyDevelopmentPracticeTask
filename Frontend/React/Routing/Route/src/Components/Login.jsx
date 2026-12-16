import React, { useState } from 'react'


export default function Login() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
  return (
    <div>
        <center>
            <div className='login-div'>
            <center><h3>Login Page</h3></center>
            <input type="text" value={email} onChange={(e) => {setEmail(e.target.value)}} placeholder='Enter your email...'/><br /><br />
            <input type="password" value={pass} onChange={(e) => {setPass(e.target.value)}} placeholder='Enter Your Password...'/><br /><br />
            <button>Login</button>
        </div>
        </center>
    </div>
  )
}
