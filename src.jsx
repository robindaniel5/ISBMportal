import Assistant,{answer} from './Assistant'
import {Sparkles,Ellipsis} from 'lucide-react'
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {LayoutDashboard,CalendarDays,BookOpen,ClipboardCheck,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,Bell,ChevronRight,ChevronLeft,ChevronDown,Menu,X,Send,Clock3,MapPin,ArrowRight,CalendarCheck,LibraryBig,ChartNoAxesCombined,NotebookPen,MessagesSquare,ScanFace,UserRound,School,PanelLeft,Mic,Check} from 'lucide-react'
import '@fontsource-variable/inter'
import Campus from './Campus'
import Attendance from './Attendance'
import './style.css'
const people=['Aarav Sharma','Meera Patel','Ishaan Rao','Diya Kapoor','Kabir Shah','Ananya Sen','Rohan Jain','Sana Khan']
const courses=[
['Marketing Management','Neha Kulkarni','Segmentation, targeting and positioning','Group buyers by need, choose a viable segment and state a distinctive benefit. Practise a positioning statement for a new brand.'],
['Financial Accounting','Rajesh Mehta','Journal entries and balance sheets','Assets equal liabilities plus equity. Record both sides of every transaction and reconcile the trial balance.'],
['Business Analytics','Priya Nair','Regression and forecasting','Interpret slope as the change in predicted output per unit of input. Evaluate forecasts on unseen observations.'],
['Organizational Behaviour','Vikram Desai','Motivation and leadership','Compare intrinsic rewards with external incentives. Apply both approaches to a team with low morale.'],
['Operations Management','Kavita Joshi','Capacity and process design','The bottleneck limits throughput. Calculate each stage’s capacity before proposing extra resources.'],
['Managerial Economics','Arjun Singh','Demand and elasticity','Divide percentage change in demand by percentage change in price. Absolute values above one indicate elastic demand.'],
['Consumer Behaviour','Neha Kulkarni','Purchase decisions','Map need recognition, research, comparison, purchase and evaluation. Identify an influence at each stage.'],
['Strategic Management','Neha Kulkarni','Industry analysis','Assess rivalry, entry barriers, substitutes and the bargaining power of buyers and suppliers.']]
const today=new Date(),day=(n=0)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+n),fmt=(d,opts={day:'numeric',month:'short'})=>d.toLocaleDateString('en-GB',opts),key=d=>d.toDateString()
const sections=['Dashboard','Timetable','Attendance','Syllabus','Examinations','Results','Placements','Events','Faculty','Calendar','Students','AI Attendance','My Classes','Profile']
const icons=[LayoutDashboard,Clock3,ClipboardCheck,BookOpen,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,CalendarDays,Users,ScanFace,School,UserRound]
const times=['09:00 AM','10:45 AM','01:00 PM','02:45 PM'],ends=['10:30 AM','12:15 PM','02:30 PM','04:15 PM']
import Login from './Login'
import Teaching,{teaching} from './Teaching'
function App(){
 const [account,set]=useState(sessionStorage.account)
 function enter(role){sessionStorage.account=role;set(role)}
 function logout(){sessionStorage.removeItem('account');sessionStorage.removeItem('faces');set(null)}
 return ['faculty','student'].includes(account)?<Portal faculty={account==='faculty'} logout={logout}/>:<Login enter={enter}/>
}
const section=i=>'ABC'[i%3]
function Portal({faculty,logout}){
const [now,tick]=useState(new Date()),[group,G]=useState('A')
React.useEffect(()=>{const t=setInterval(()=>{const d=new Date();if(key(d)!==key(today))location.reload();else tick(d)},15000);return ()=>clearInterval(t)},[])
const groups=faculty?[[0,12,1,10,11,3,4,5],[9,7]]:[[0,1,2,3,4,5],[9,6,7,8]]
const [page,setPage]=useState(0),[term,T]=useState(2),[offset,D]=useState(0),[month,M]=useState(0),[open,O]=useState(false),[modal,P]=useState(null),[chat,C]=useState(false),[messages,H]=useState([]),[search,S]=useState(''),[student,U]=useState(0),[logs,L]=useState(()=>JSON.parse(localStorage.logs||'{}')),[subject,B]=useState(0)
function go(i){if(i!==13&&!groups.flat().includes(i))return;setPage(i);O(false);P(null);D(0);M(0);S('');window.scrollTo(0,0)}
const user=faculty?'Dr. Neha Kulkarni':people[0],id=i=>'PGDM26-0'+(41+i),idx=faculty?student:0
const subjects=[0,1,2,3,4,5].map((_,i)=>courses[([6,0,7][term-1]+i)%8])
const assigned=subjects.filter(s=>s[1]===courses[0][1])
const events=[[0,'Guest Talk: Building a Brand','Riya Malhotra · Main Auditorium · 01:00 PM'],[term,'Deloitte placement drive','Auditorium · 10:00 AM · Business Analyst'],[term+3,'Cultural Fest','Amphitheatre · 05:00 PM'],[term+6,'Inter-college basketball','Sports ground · 04:00 PM'],[term+9,'Campus holiday','No lectures scheduled']]
const exams=subjects.map(([name],i)=>[10+term+i*2,name+' exam','10:00 AM – 12:00 PM · Hall '+(i+1)])
const all=[...events,...exams]
function list(n){return teaching(day(n),assigned,n===events[4][0])}
function openLecture(l,n){
 P([l.course[0],<><h3>PGDM · Section {l.section} · Room {l.room}</h3><p>{key(day(n))} · {times[l.slot]} – {ends[l.slot]}</p><p>{l.course[2]}</p>{n===0&&<button className="primary" onClick={()=>{G(l.section);B(assigned.indexOf(l.course));go(11)}}>Take attendance</button>}</>])
}
function lessons(n){
 if(n===events[4][0]||day(n).getDay()===0)return []
 if(faculty)return list(n).map(l=>[l.course[0]+' · Section '+l.section+' · Room '+l.room,l.slot])
 const others=subjects.filter(s=>!assigned.includes(s))
 return [list(n)[0].course,...[0,1,2].map(i=>others[((n+i)%others.length+others.length)%others.length])].map((s,i)=>!faculty&&!n&&i===2?[events[0][1],'Riya Malhotra','Main Auditorium','Guest Talk']:[s[0],'Dr. '+s[1],'Room '+(201+i*2),'Lecture'])
}
const logKey=term+'|'+key(today)+'|'+group+'|'+assigned[subject][0]
function counts(i){let total=20,present=[18,17,19,16,18,17][i]+term-2;Object.entries(logs).forEach(([k,v])=>{if(k.startsWith(term+'|')&&k.includes('|A|')&&k.endsWith('|'+subjects[i][0])){total++;if(v.includes(people[0]))present++}});return [present,total]}
const totals=subjects.reduce(([a,b],_,i)=>[a+counts(i)[0],b+counts(i)[1]],[0,0])
const rate=(100*totals[0]/totals[1]).toFixed(1)+'%',gpa=(8.2+term*.2-idx*.1).toFixed(2)
function profile(i){return <>{Object.entries({Name:people[i],'Student ID':id(i),Programme:'PGDM · 2026–28 · Section '+section(i),Major:['Marketing','Finance','Operations'][i%3],Minor:['Business Analytics','HR'][i%2],City:['Pune','Ahmedabad','Mumbai','Delhi','Surat','Kolkata','Indore','Lucknow'][i],Email:people[i].toLowerCase().replace(' ','.')+'@example.edu',Phone:'+91 98XXX 0000'+i,Trimester:term}).map(([k,v])=><div className="row" key={k}>{k}<b>{v}</b></div>)}</>}
function listing(list){return list.length?list.map(([n,name,info])=><div className="row" key={name}><strong>{fmt(day(n))}</strong><div style={{flex:1}}><b>{name}</b><small>{info}</small></div></div>):<p>No events scheduled.</p>}
function schedule(n){if(faculty)return <Teaching {...{day,n,list,now,times,ends}} open={openLecture}/>;return lessons(n).length?lessons(n).map(([name,teacher,room,type],i)=><button key={name} className={'lesson c'+i} onClick={()=>P([name,<p>{fmt(day(n))} · {times[i]} – {ends[i]}<br/>{teacher} · {room}<br/>{type==='Lecture'?subjects.find(s=>s[0]===name)[2]:events[0][2]}</p>])}><div className="time">{times[i]}<small>{ends[i]}</small></div><div className="line"/><div className="detail"><b>{name}</b><small><UserRound/>{teacher}<MapPin/>{room}</small></div><em>{type}</em><ChevronRight size={16}/></button>):<p>No lectures scheduled.</p>}
const date=new Date(today.getFullYear(),today.getMonth()+month,1)
function calendar(){return <><div className="bar"><h3>{fmt(date,{month:'long',year:'numeric'})}</h3><button aria-label="Previous month" onClick={()=>M(month-1)}><ChevronLeft/></button><button aria-label="Next month" onClick={()=>M(month+1)}><ChevronRight/></button></div><div className="grid">{'Su Mo Tu We Th Fr Sa'.split(' ').map(x=><small key={x}>{x}</small>)}{Array.from({length:Math.ceil((date.getDay()+new Date(date.getFullYear(),date.getMonth()+1,0).getDate())/7)*7},(_,i)=>{
const d=new Date(date.getFullYear(),date.getMonth(),i-date.getDay()+1),items=all.filter(([n])=>key(day(n))===key(d))
return <button key={i} onClick={()=>P([key(d),<>{listing(items)}{schedule(Math.round((d-day())/86400000))}</>])} className={(key(d)===key(today)?'today':d.getMonth()!==date.getMonth()?'dim':'')+(items.length?' dot '+(items[0][1].includes('holiday')?'holiday':''):'')}>{d.getDate()}</button>})}</div><div className="legend"><span>Event / Exam</span><span>Holiday</span></div></>}
const stats=faculty?[[School,'My classes',3,12],[Users,'Students',8,10],[ScanFace,'Present today',logs[logKey]?.length??'–',11],[FileText,'Upcoming exams',6,4]]:[[CalendarCheck,'Attendance',rate,2],[ChartNoAxesCombined,'CGPA',gpa,5],[LibraryBig,'Subjects','06',3],[NotebookPen,'Upcoming exams','06',4]]
function dashboard(){return <><section className="hero"><Campus/><div><h1>Welcome back, {faculty?'Dr. Neha':'Aarav'}! <span>👋</span></h1><p>{faculty?'Here’s your teaching schedule and class overview.':'Here’s your academic overview for today.'}</p><div className="info"><GraduationCap/> PGDM 2026–28 <i/> {faculty?'Sections A, B, C':'Section A'} <i/> Trimester {term}</div></div></section>
<div className="stats">{stats.map(([Icon,label,value,target],i)=><button key={label} className={'card stat c'+i} onClick={()=>go(target)}><span><Icon/></span><div>{label}<b>{value}</b></div><svg viewBox="0 0 80 40"><defs><linearGradient id={'g'+i} x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs><path d={['M0 29Q9 29 14 20T29 19T46 15T61 11T79 3','M0 30L13 23L24 26L39 13L51 19L64 9L72 11L79 4','M0 29Q8 16 16 21T32 16T49 13T66 10L79 4','M0 26L12 20L23 27L38 12L50 19L66 8L79 14'][i]+' V40H0'} fill={'url(#g'+i+')'} stroke="currentColor" strokeWidth="2" strokeDasharray="98 200"/></svg></button>)}</div>
<div className="columns"><section className="card"><div className="bar"><h2>Today’s Schedule</h2><button className="link" onClick={()=>go(1)}>View timetable <ArrowRight/></button></div>{schedule(0)}</section><section className="card"><div className="bar"><h2>Academic Calendar</h2><button aria-label="Open calendar" onClick={()=>go(9)}><CalendarDays/></button></div>{calendar()}</section></div>
<section className="card"><div className="bar"><h2>Upcoming Events</h2><button className="link" onClick={()=>go(7)}>View all <ArrowRight/></button></div>{listing(events.slice(1,4))}</section></>}
function content(){
switch(page){
case 1:return <><div className="bar"><button onClick={()=>D(offset-1)}><ChevronLeft/></button><h3>{key(day(offset))}</h3><button onClick={()=>D(offset+1)}><ChevronRight/></button><button onClick={()=>D(0)}>Today</button></div>{schedule(offset)}</>
case 2:return <><h2>{rate} overall attendance</h2>{subjects.map(([name],i)=><div className="row" key={name}>{name}<b>{counts(i).join(' / ')} sessions</b></div>)}</>
case 12:return ['A','B','C'].map(c=><div key={c} className="row"><div><b>PGDM · Section {c}</b><small>{assigned.map(s=>s[0]).join(' · ')}</small></div><button onClick={()=>go(1)}>View timetable <ChevronRight/></button></div>)
case 3:case 8:return (faculty?assigned:subjects).map(([name,f,topic,note])=><div className="row" key={name}><div><b>{name}</b><small>Dr. {f} · PGDM {faculty?'A, B, C':'A'} · 3 credits</small>{page!==8&&<p>{topic}</p>}</div>{page===8?<span>{f.toLowerCase().replace(' ','.')}@example.edu</span>:<button onClick={()=>P([name,<><h3>{topic}</h3><p>{note}</p></>])}>Exam notes <ChevronRight/></button>}</div>)
case 4:return <>{listing(exams)}<button className="primary" onClick={()=>go(3)}>Browse exam notes</button></>
case 5:return <>{faculty&&<select value={student} onChange={e=>U(+e.target.value)}>{people.map((n,i)=><option key={n} value={i}>{n}</option>)}</select>}<h3>{people[idx]} · Midterm results · CGPA {gpa}</h3>{subjects.map(([name],i)=><div key={name} className="row">{name}<b>{74+(i*7+term+idx)%22} / 100</b></div>)}</>
case 6:return <><h3>Upcoming placement drives</h3>{listing([events[1],[term+5,'KPMG · Consulting Analyst','Seminar Hall · 11:00 AM']])}<h3>My selections</h3><p>{term===2?'Selected · TCS · Management Trainee':'No selections yet.'}</p></>
case 7:return listing(events)
case 9:return <div className="columns"><div>{calendar()}</div><div>{listing(all)}</div></div>
case 10:return <><input placeholder="Search name or ID" value={search} onChange={e=>S(e.target.value)}/>{people.map((n,i)=>(n+id(i)).toLowerCase().includes(search.toLowerCase())&&<button className="row" key={n} onClick={()=>P([n,profile(i)])}>{n} · Section {section(i)}<span>{id(i)}</span><ChevronRight/></button>)}</>
case 11:return <><h3>PGDM · {key(today)}</h3><select aria-label="Section" value={group} onChange={e=>G(e.target.value)}>{['A','B','C'].map(c=><option key={c} value={c}>Section {c}</option>)}</select> <select value={subject} onChange={e=>B(+e.target.value)}>{assigned.map(([name],i)=><option value={i} key={name}>{name}</option>)}</select><Attendance key={logKey} people={people.filter((_,i)=>section(i)===group)} existing={logs[logKey]} save={v=>{const next={...logs,[logKey]:v};localStorage.logs=JSON.stringify(next);L(next)}}/></>
case 13:return faculty?<p>{user} · Marketing · PGDM A, B, C</p>:profile(0)
}}
function ask(q){
 const result=answer(q,{faculty,day,fmt,lessons,times,now,subjects,assigned,events,exams,rate,counts,gpa,term,previous:messages.at(-1)?.topic})
 H([...messages,{q,...result}])
}
const tabs=[[0,'Home',LayoutDashboard],[1,'Timetable',Clock3],[-1,'Assistant',Sparkles],[faculty?11:2,'Attendance',ClipboardCheck],[-2,'More',Ellipsis]]
return <><aside className={open?'open':''}><div className="brand"><img src="/logo.jpg"/><div>ISB&amp;M<small>Academic Portal</small></div></div>
<div className="roleBadge">{faculty?"Faculty portal":"Student portal"}</div>
{groups.map((group,i)=><div key={i}><h5>{i?'Campus':'Academics'}</h5>{group.map(j=>{const Icon=icons[j];return <button key={j} className={'nav '+(page===j?'active':'')} onClick={()=>go(j)}><Icon/>{j===8?'Faculty Directory':sections[j]}</button>})}</div>)}
<button className="nav bottom" onClick={()=>go(13)}><UserRound/>My Profile</button><button className="nav signout" onClick={logout}>Sign out</button></aside>
{open&&<div className="shade" onClick={()=>O(false)}/>}
<main><header><button className="mobile" onClick={()=>O(true)}><Menu/></button><h2>{sections[page]}</h2><div className="date"><CalendarDays/>{fmt(today,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</div><button className="bell" aria-label="Notifications" onClick={()=>P(['Notifications',listing(all.slice(0,3))])}><Bell/></button><button className="user" onClick={()=>go(13)}><span>{faculty?'NK':'AS'}</span><div>{user}<small>{faculty?'Faculty':id(0)}</small></div><ChevronDown/></button></header>
<article key={page+'-'+term+faculty}><div className="bar intro"><h2>{page?sections[page]:faculty?'Faculty Overview':'Student Overview'}</h2><label className="term"><CalendarDays/><select aria-label="Trimester" value={term} onChange={e=>{T(+e.target.value);B(0);H([]);D(0);M(0)}}>{[1,2,3].map(n=><option key={n} value={n}>Trimester {n}</option>)}</select><ChevronDown/></label></div>{page?<section className="card">{content()}</section>:dashboard()}</article></main>
{modal&&<div className="shade modal" onClick={()=>P(null)}><section className="card" onClick={e=>e.stopPropagation()}><div className="bar"><h2>{modal[0]}</h2><button onClick={()=>P(null)}><X/></button></div>{modal[1]}</section></div>}
<nav className="phoneTabs" aria-label="Mobile navigation">{tabs.map(([id,label,Icon])=>{
 const selected=chat?id===-1:open?id===-2:id===page||id===-2&&!tabs.some(([n])=>page===n)
 return <button key={id} aria-current={selected?'page':undefined} onClick={()=>{if(id===-1){O(false);C(!chat)}else{C(false);if(id===-2)O(!open);else go(id)}}}><Icon/>{label}</button>
})}</nav>
{chat&&<Assistant {...{messages,ask,go,term,faculty}} close={()=>C(false)} reset={()=>H([])}/>}
<button aria-label="Chat" className="float" onClick={()=>C(!chat)}>{chat?<X/>:<Sparkles/>}</button></>}
createRoot(document.getElementById('root')).render(<App/>)
