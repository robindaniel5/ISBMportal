import {sectionNames} from './sections'
import Csv from './Csv'
import React,{useState,useEffect,useRef} from 'react'
import {MapPin,ImagePlus,LogIn,LogOut,CheckCircle2,Clock3,LocateFixed} from 'lucide-react'

// Approximate Nande campus centre. Confirm the perimeter before operational use.
export const campus={lat:18.5436,lon:73.7328,radius:250,maxAccuracy:100}
export const campusDate=(ms=Date.now())=>new Date(ms).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'})
const time=ms=>new Date(ms).toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
const date=ms=>new Date(ms).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'})
export const readPunches=()=>JSON.parse(localStorage.getItem('isbm.punches')||'[]')
function locate(){
 if(!window.isSecureContext||!navigator.geolocation)throw Error('Open the portal using HTTPS or localhost to enable location access.')
 return new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,e=>{
   reject(Error(({1:'Location access denied. Allow precise location in your browser’s site settings, then retry.',2:'Location unavailable. Turn on device location and retry.',3:'Location timed out. Move near a window and retry.'})[e.code]||'Could not check your location. Please retry.'))
 },{enableHighAccuracy:true,maximumAge:0,timeout:18000}))
}
function verify({latitude,longitude,accuracy}){
 if(![latitude,longitude,accuracy].every(Number.isFinite)||accuracy<0||accuracy>campus.maxAccuracy)
   throw Error('Location is too imprecise. Enable precise location or move near a window and try again.')
 const rad=Math.PI/180
 const a=Math.sin((latitude-campus.lat)*rad/2)**2+Math.cos(campus.lat*rad)*Math.cos(latitude*rad)*Math.sin((longitude-campus.lon)*rad/2)**2
 const distance=12742000*Math.asin(Math.sqrt(a))
 if(distance>campus.radius)throw Error('Outside the Nande campus zone. Please retry from campus.')
 if(distance+accuracy>campus.radius)throw Error('Your location overlaps the campus boundary. Please retry with a more accurate reading.')
}
export default function Attendance({owner,user,term,courses,initialSection,faculty,punches,update}){
 const [chosen,setCourse]=useState(courses[0]),[section,setSection]=useState(initialSection)
 const [photo,setPhoto]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('')
 const mounted=useRef(false)
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false}},[])
 useEffect(()=>()=>{if(photo)URL.revokeObjectURL(photo)},[photo])
 const records=punches.filter(r=>r.owner===owner)
 const active=records.find(r=>!r.out)
 const course=active?.course||chosen,group=active?.group||section
 const same=r=>r.owner===owner&&r.term===term&&r.course===course&&r.group===group&&campusDate(r.start)===campusDate()
 const completed=records.find(same)
 const history=records.filter(r=>r.term===term)
 function reset(){setNotice('');setError('');setPhoto('')}
 async function upload(e){
  const image=e.target.files?.[0];e.target.value=''
  if(!image)return
  reset()
  if(!/^image\/(jpeg|png|webp)$/.test(image.type)||image.size>12*1024*1024)return setError('Choose a JPG, PNG or WebP photo up to 12 MB.')
  setBusy(true)
  const url=URL.createObjectURL(image)
  try{
   const img=new Image();img.src=url;await img.decode()
   if(!mounted.current){URL.revokeObjectURL(url);return}
   setPhoto(url)
  }catch{URL.revokeObjectURL(url);setError('This image could not be opened. Choose a different photo.')}
  finally{setBusy(false)}
 }
 async function punch(){
  if(busy||(!active&&(!photo||completed)))return
  setBusy(true);setNotice('Checking your campus location…');setError('')
  try{
   const position=await locate()
   if(!mounted.current)return
   verify(position.coords)
   const latest=readPunches(),current=latest.find(r=>r.owner===owner&&!r.out)
   if(current?.start!==active?.start||(!active&&latest.some(same))){
    update(latest);throw Error('Attendance changed in another tab. Check the updated record.')
   }
   const now=Date.now()
   const next=active?latest.map(r=>r===current?{...r,out:now}:r):[{owner,term,course,group,start:now},...latest]
   localStorage.setItem('isbm.punches',JSON.stringify(next))
   update(next);setPhoto('')
   setNotice('Successfully punched '+(active?'out':'in')+' at '+time(now)+' IST.')
  }catch(err){setNotice('');setError(err.message)}
  finally{setBusy(false)}
 }
 return <section className="punch">
  <div className="bar"><h2>Class attendance</h2><span className={'punchState '+(active||completed?'checked':'')}>{active?'Punched in':completed?'Completed':'Not punched in'}</span></div>
  <div className="punchMeta">{user} · {date(Date.now())} · IST</div>
  <div className="punchTools">
   <label>Subject<select disabled={!!active||busy} value={course} onChange={e=>{reset();setCourse(e.target.value)}}>{[...new Set([...courses,course])].map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Section<select value={group} disabled={!faculty||!!active||busy} onChange={e=>{reset();setSection(e.target.value)}}>{[...sectionNames].map(x=><option key={x} value={x}>Section {x}</option>)}</select></label>
  </div>
  {active||completed?<div className="punchSummary"><CheckCircle2/><div><b>{course} · Section {group}</b><small>Trimester {(active||completed).term} · {date((active||completed).start)} · In {time((active||completed).start)}{!active&&' · Out '+time(completed.out)}</small></div></div>:
  <label className="photoPicker">
   <input type="file" aria-label="Classroom photo" disabled={busy} accept="image/jpeg,image/png,image/webp" onChange={upload}/>
   {photo?<img src={photo} alt="Classroom photo preview"/>:<ImagePlus/>}
   <b>{photo?'Change classroom photo':'Upload your classroom photo'}</b><small>JPG, PNG or WebP · Up to 12 MB</small>
  </label>}
  <div className="campusCheck"><MapPin/><div><b>ISB&M · Nande, Pune</b><small>Allow location when prompted. Both punches require a precise reading inside the {campus.radius} m campus zone.</small></div></div>
  <div className="punchActions">
   <button className="primary" disabled={busy||!!active||!!completed||!photo} onClick={punch}><LogIn/>Punch in</button>
   <button className="primary" disabled={busy||!active} onClick={punch}><LogOut/>Punch out</button>
  </div>
  <div role="status" aria-live="polite">{notice&&<div className="punchNotice">{busy?<LocateFixed/>:<CheckCircle2/>}{notice}</div>}</div>
  {error&&<p role="alert" className="warning">{error}</p>}
  <small>Photo and location are checked on this device. Neither is saved. One session per subject and section per day.</small>
  <h3>My punches · Trimester {term}</h3>
  <Csv name={"punches-T"+term} label="Punch history CSV" rows={history.map(r=>({Name:user,Account:owner,Term:term,Section:r.group,Subject:r.course,In:new Date(r.start).toISOString(),Out:r.out?new Date(r.out).toISOString():""}))}/>{history.length?history.map(r=><div key={r.start} className="row"><div><b>{r.course} · {r.group}</b><small>{date(r.start)} · Campus verified</small></div><span><Clock3/>{time(r.start)} – {r.out?time(r.out):'In progress'}</span></div>):<p>No punches recorded this trimester.</p>}
 </section>
}
