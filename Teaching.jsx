import React from 'react'
import {Clock3,MapPin,ChevronRight} from 'lucide-react'
export function teaching(day,assigned,holiday){
 if(day.getDay()===0||holiday)return []
 return ['A','B','C'].map((section,i)=>{
 const slot=[0,1,3][i]
 return {section,course:assigned[(i+day.getDay())%assigned.length],room:['201','304','106'][i],slot,start:[540,645,885][i]}
 })
}
export default function Teaching({day,n,list,now,times,ends,open}){
 const mins=now.getHours()*60+now.getMinutes()
 const next=Array.from({length:8},(_,k)=>list(k).map(l=>({...l,k}))).flat().find(l=>l.k||l.start>mins)
 return <>
 {n===0&&next&&<button className="next" onClick={()=>open(next,next.k)}>
 <div><strong>NEXT LECTURE · {next.k===0?'TODAY':day(next.k).toDateString()}</strong><h3>{next.course[0]}</h3>
 PGDM · Section {next.section} · Room {next.room}</div>
 <b><Clock3/>{times[next.slot]} – {ends[next.slot]}</b></button>}
 {list(n).length?list(n).map(l=>{
 const state=n<0||(!n&&mins>=l.start+75)?'Completed':n===0&&mins>=l.start?'In progress':next?.k===n&&next.section===l.section?'Up next':'Scheduled'
 return <button key={l.section} className={'lesson teaching c'+l.slot} onClick={()=>open(l,n)}>
 <div className="time">{times[l.slot]}<small>{ends[l.slot]}</small></div><div className="line"/>
 <div className="detail"><b>{l.course[0]}</b><small>PGDM · Section {l.section} <MapPin/> Room {l.room}</small></div>
 <span className="state">{state}</span><ChevronRight/></button>
 }):<p>No lectures scheduled for this date.</p>}
 </>
}
