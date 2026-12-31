import React, {useState} from 'react'
import Campus from './Campus'
import {GraduationCap, School} from 'lucide-react'

export default function Login({enter}) {
  const [role, setRole] = useState('student')
  return <div className="login">
    <section className="card">
      <div className="brand"><img src="/logo.jpg" alt=""/>ISB&amp;M</div>
      <h1>Academic Portal</h1>
      <p>Choose your portal</p>
      <div className="switch">
        {['Student','Faculty'].map(label => {
          const value = label.toLowerCase()
          return <button key={value} aria-pressed={role === value}
            className={role === value ? 'chosen' : ''} onClick={() => setRole(value)}>
            {value === 'faculty' ? <School/> : <GraduationCap/>}{label}
          </button>
        })}
      </div>
      <form key={role} autoComplete="off" onSubmit={event => {event.preventDefault(); enter(role)}}>
        <label>{role === 'faculty' ? 'Faculty' : 'Student'} ID
          <input type="text"/>
        </label>
        <label>Password
          <input type="password"/>
        </label>
        <button className="primary">Login</button>
      </form>
    </section>
    <Campus/>
  </div>
}

