import React from 'react'
import { useEffect } from 'react'
import axios from "axios"

const Register = () => {

    useEffect(() => {
      const data = axios.get("https://localhost:4000/user/register")
    }, [])
  return (
    <div>
      <h1>Registration form</h1>
      <label htmlFor="email">  Email </label>
      <input type="email" id="email" />
      <label htmlFor="name">Name</label>
      <input type="text" id="name" />
      <label htmlFor="phone">Phone</label>
      <input type="number" id="phone"/>
      <label htmlFor="password">Password</label>
      <input type="password" id="password"/>
      <button>Submit</button>
    </div>
  )
}

export default Register
