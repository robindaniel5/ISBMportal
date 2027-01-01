import React,{useState} from 'react'
import Csv from './Csv'
import {id,section} from './Academic'

const choices=['Marketing','Finance','Supply Chain','HR','Media & Comm','Business Analytics']
export function specialisation(requests,i){
 const approved=requests.find(r=>r.student===id(i)&&r.status==='Approved')
 return approved||{major:['Marketing','Finance','Supply Chain'][i%3],minor:['Business Analytics','HR'][i%2]}
}
export function SpecializationRoster({requests,people}){
 const [selected,setSelected]=useState(null)
 const normalize=value=>value==='Human Resources'?'HR':value==='Logistics & SCM'?'Supply Chain':value
 const rows=people.map((name,i)=>({name,studentId:id(i),section:section(i),...specialisation(requests,i)}))
 const students=selected?rows.filter(r=>normalize(r.major)===selected):[]
 return <><div className="bar"><div><h2>Students by MBA specialization</h2><p>Select a specialization to see its students, sections, majors and minors.</p></div><Csv name={selected?selected.toLowerCase().replaceAll(' ','-')+'-specialization-students':'student-specializations'} label="Specialization CSV" rows={(selected?students:rows).map(r=>({Name:r.name,ID:r.studentId,Section:r.section,Major:r.major,Minor:r.minor}))}/></div><div className="specializationRoster">{choices.map(name=>{
  const students=rows.filter(r=>normalize(r.major)===name)
  return <button type="button" className="card specializationGroup" key={name} aria-pressed={selected===name} onClick={()=>setSelected(current=>current===name?null:name)}><span className="specializationCardTop"><b>{name}</b><span>{students.length} {students.length===1?'student':'students'}</span></span><small>{selected===name?'Selected · click to close':'View student roster'}</small></button>
 })}</div>{selected&&<section className="card specializationDetails"><div className="bar"><div><h2>{selected} students</h2><p>{students.length} enrolled in this major specialization.</p></div><button className="link" onClick={()=>setSelected(null)}>Close</button></div>{students.length?students.map(student=><div className="row" key={student.studentId}><div><b>{student.name}</b><small>Section {student.section} · Major: {student.major} · Minor: {student.minor}</small></div><span>{student.studentId}</span></div>):<p>No students enrolled in this major specialization yet.</p>}</section>}</>
}
export default function Requests({requests,save,people,chair,term}){
 const own=requests.filter(r=>chair||r.student===id(0))
 const current=specialisation(requests,0)
 const [major,setMajor]=useState(current.major)
 const [minor,setMinor]=useState(current.minor)
 const pending=own.some(r=>r.status==='Pending')
 function submit(e){
  e.preventDefault()
  if(pending||major===minor)return
  save([{student:id(0),name:people[0],section:section(0),term,major,minor,status:'Pending',submitted:new Date().toISOString()},...requests])
 }
 function decide(row,status){
  save(requests.map(r=>r===row?{...r,status,reviewed:new Date().toISOString()}:r))
 }
 return <>
 <div className="bar"><h3>{chair?'Specialization requests':'My specialization'}</h3>
 {own.length>0&&<Csv name="specializations" rows={own.map(r=>({...r,reviewed:r.reviewed||''}))}/>}</div>
 {!chair&&<><p>Current major · {current.major}<br/>Current minor · {current.minor}</p>
 {!pending&&<form className="specForm" onSubmit={submit}>
 <label>Major<select value={major} onChange={e=>setMajor(e.target.value)}>{choices.slice(0,-1).map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Minor<select value={minor} onChange={e=>setMinor(e.target.value)}>{choices.map(c=><option key={c}>{c}</option>)}</select></label>
 <p>{major===minor?'Choose two different specializations.':'Business Analytics is available as a minor only.'}</p>
 <button className="primary" disabled={major===minor}>Submit request</button></form>}</>}
 <h3 className="sectionHead">{chair?'All requests':'Request history'}</h3>
 {!own.length&&<p>No requests yet.</p>}
 {own.map(r=><div className="row specRow" key={r.submitted}><div><b>{r.name} · {r.student}</b>
 <small>Section {r.section} · T{r.term} · {new Date(r.submitted).toLocaleDateString('en-GB')}</small>
 <p>Major · {r.major}<br/>Minor · {r.minor}</p></div>
 <strong>{r.status}</strong>
 {chair&&r.status==='Pending'&&<div className="tools"><button className="primary" onClick={()=>decide(r,'Approved')}>Approve</button><button className="signout" onClick={()=>decide(r,'Rejected')}>Reject</button></div>}</div>)}
 </>
}
