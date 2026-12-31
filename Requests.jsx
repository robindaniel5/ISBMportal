import React,{useState} from 'react'
import Csv from './Csv'
import {id,section} from './Academic'

const choices=['Marketing','Finance','Supply Chain','HR','Media & Comm','Business Analytics']
export function specialisation(requests,i){
 const approved=requests.find(r=>r.student===id(i)&&r.status==='Approved')
 return approved||{major:['Marketing','Finance','Supply Chain'][i%3],minor:['Business Analytics','HR'][i%2]}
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
