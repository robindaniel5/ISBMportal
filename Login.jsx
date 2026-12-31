import React, {useState} from 'react'
import Campus from './Campus'
import {GraduationCap, School, ShieldCheck} from 'lucide-react'

export default function Login({enter}) {
  const [role, setRole] = useState('student')
  return <div className="login">
    <section className="card">
      <div className="brand"><img src="/logo.jpg" alt=""/>ISB&amp;M</div>
      <h1>Campus Portal</h1>
      <p>Choose your portal</p>
      <div className="switch">
        {['Admission','Academic Chairperson','Faculty','Student','Placement Cell'].map(label => {
          const value = ({'Placement Cell':'cell','Admission':'admin','Academic Chairperson':'chair'})[label]||label.toLowerCase()
          return <button key={value} aria-pressed={role === value}
            className={role === value ? 'chosen' : ''} onClick={() => setRole(value)}>
            {value === 'admin' ? <ShieldCheck/> : value==='chair'? <GraduationCap/> : value === 'faculty' ? <School/> : <GraduationCap/>}{label}
          </button>
        })}
      </div>
      <form key={role} autoComplete="off" onSubmit={event => {event.preventDefault(); enter(role)}}>
        <label>{role==='cell'?'Placement Cell':role==='admin'?'Admission':role==='chair'?'Chairperson':role[0].toUpperCase()+role.slice(1)} ID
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


