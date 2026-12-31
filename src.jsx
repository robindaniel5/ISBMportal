import {createPortal} from 'react-dom'
import Assistant,{answer} from './Assistant'
import {Sparkles,Ellipsis} from 'lucide-react'
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {LayoutDashboard,CalendarDays,BookOpen,ClipboardCheck,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,Bell,ChevronRight,ChevronLeft,ChevronDown,Menu,X,Send,Clock3,MapPin,ArrowRight,CalendarCheck,LibraryBig,ChartNoAxesCombined,NotebookPen,MessagesSquare,ScanFace,UserRound,School,PanelLeft,Mic,Check} from 'lucide-react'
import '@fontsource-variable/inter'
import Campus from './Campus'
import Attendance from './Attendance'
import academicCss from './style.css?inline'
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
const sections=['Dashboard','Timetable','Attendance','Syllabus','Examinations','Results','Placements','Events','Faculty','Calendar','Students','AI Attendance','My Classes','Profile','Applications','Admission Form','GDPI Calendar','Selected List','Manage Faculty','Upload Marks']
const icons=[LayoutDashboard,Clock3,ClipboardCheck,BookOpen,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,CalendarDays,Users,ScanFace,School,UserRound,Users,NotebookPen,CalendarDays,GraduationCap,School,NotebookPen]
const times=['09:00 AM','10:45 AM','01:00 PM','02:45 PM'],ends=['10:15 AM','12:00 PM','02:15 PM','04:00 PM']
import Login from './Login'
import Teaching,{teaching} from './Teaching'
const Admin = React.lazy(()=>import('./Admin'))
const Placement=React.lazy(()=>import('./Placement'))
function App(){

 const [account,set]=useState(null)
 function logout(){window.scrollTo(0,0);sessionStorage.removeItem('faces');set(null)}
 return <><style>{academicCss}</style>{account?<Portal account={account} faculty={account==='faculty'} logout={logout}/>:<Login enter={set}/>}</>
}
function Module({children}){
 const [root,set]=useState(null)
 const attach=React.useCallback(el=>{if(el)set(el.shadowRoot||el.attachShadow({mode:'open'}))},[])
 return <div ref={attach}>{root&&createPortal(<React.Suspense fallback={<p>Loading…</p>}>{children}</React.Suspense>,root)}</div>
}
const adminPages={0:'dashboard',14:'applications',15:'form',16:'gdpi',17:'selected'}
import {useRecords,section,id,groups as studentOptions,Sections,FacultyManager,Marks,result} from './Academic'
function curriculum(t){
 return Array.from({length:6},(_,i)=>courses[([6,0,7,6,0,7][t-1]+i)%8])
}

function Portal({faculty,logout,account}){
const chair=account==='chair',admin=account==='admin',replyRef=React.useRef(null)
const [now,tick]=useState(new Date()),[group,G]=useState('A')
React.useEffect(()=>{const t=setInterval(()=>{const d=new Date();if(key(d)!==key(today))location.reload();else tick(d)},15000);return ()=>clearInterval(t)},[])
const [staff,saveStaff]=useRecords('portalStaff',[...new Set(courses.map(c=>c[1]))])
const [assignments,assign]=useRecords('teachingAssignments',{})
const [certificates,certify]=useRecords('placementApprovals',{})
const [marks,saveMarks]=useRecords('courseResults',{})
const [teacher,pickTeacher]=useState(courses[0][1])
const groups=chair?[[0,18,10,5,3,4],[9,6,7]]:admin?[[0,14,15,16,17],[6]]:faculty?[[0,12,1,10,11,19,3,4,5],[9,6,7]]:[[0,1,2,3,4,5],[9,6,7,8]]
const [page,setPage]=useState(0),[term,T]=useState(2),[offset,D]=useState(0),[month,M]=useState(0),[open,O]=useState(false),[modal,P]=useState(null),[chat,C]=useState(false),[messages,H]=useState([]),[search,S]=useState(''),[student,U]=useState(0),[logs,L]=useState(()=>JSON.parse(localStorage.logs||'{}')),[subject,B]=useState(0)
function go(i){C(false);if(i!==13&&!groups.flat().includes(i))return;setPage(i);O(false);P(null);D(0);M(0);S('');window.scrollTo(0,0)}
const subjects=curriculum(term).map(([name,f,...rest])=>[name,assignments[[term,name]]||f,...rest])
const activeTeacher=subjects.some(s=>s[1]===teacher)?teacher:subjects[0][1]
const assigned=faculty?subjects.filter(s=>s[1]===activeTeacher):[subjects[0]]
const user=chair?'Academic Chairperson':admin?'Admission Office':faculty?'Dr. '+activeTeacher:people[0],idx=faculty||chair?student:0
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
 const others=subjects.filter(s=>s!==list(n)[0].course)
 return [list(n)[0].course,...[0,1,2].map(i=>others[((n+i)%others.length+others.length)%others.length])].map((s,i)=>!faculty&&!n&&i===2?[events[0][1],'Riya Malhotra','Main Auditorium','Guest Talk']:[s[0],'Dr. '+s[1],'Room '+(201+i*2),'Lecture'])
}
const logKey=term+'|'+key(today)+'|'+group+'|'+(assigned[subject]||assigned[0])[0]
function counts(i){let total=20,present=[18,17,19,16,18,17][i]+term%3-2;Object.entries(logs).forEach(([k,v])=>{if(k.startsWith(term+'|')&&k.includes('|A|')&&k.endsWith('|'+subjects[i][0])){total++;if(v.includes(people[0]))present++}});return [present,total]}
const totals=subjects.reduce(([a,b],_,i)=>[a+counts(i)[0],b+counts(i)[1]],[0,0])
const rate=(100*totals[0]/totals[1]).toFixed(1)+'%',records=(t,i)=>curriculum(t).map(([name],j)=>({name,...result(marks,t,name,i,j)}))
const results=records(term,idx)
const average=rows=>(rows.reduce((sum,r)=>sum+r.points,0)/rows.length).toFixed(2)
const progress=i=>{
 const rows=Array.from({length:term},(_,j)=>records(j+1,i)).flat()
 const gpa=average(rows)
 const eligible=Number(gpa)>=3&&!rows.some(r=>!r.points)
 const signature=JSON.stringify(rows)
 return {gpa,eligible,signature,approved:eligible&&certificates[[term,id(i)]]===signature}
}
const {gpa,eligible,signature,approved}=progress(idx)
function profile(i){return <>{Object.entries({Name:people[i],'Student ID':id(i),Programme:'PGDM · 2026–28 · Section '+section(i),Major:['Marketing','Finance','Logistics and Supply Chain Management'][i%3],Minor:['Business Analytics','Human Resource Management'][i%2],City:['Pune','Ahmedabad','Mumbai','Delhi','Surat','Kolkata','Indore','Lucknow'][i],Email:people[i].toLowerCase().replace(' ','.')+'@example.edu',Phone:'+91 98XXX 0000'+i,Trimester:term}).map(([k,v])=><div className="row" key={k}>{k}<b>{v}</b></div>)}</>}
function listing(list){return list.length?list.map(([n,name,info])=><div className="row" key={name}><strong>{fmt(day(n))}</strong><div style={{flex:1}}><b>{name}</b><small>{info}</small></div></div>):<p>No events scheduled.</p>}
function schedule(n){if(faculty)return <Teaching {...{day,n,list,now,times,ends}} open={openLecture}/>;return lessons(n).length?lessons(n).map(([name,teacher,room,type],i)=><button key={name} className={'lesson c'+i} onClick={()=>P([name,<p>{fmt(day(n))} · {times[i]} – {ends[i]}<br/>{teacher} · {room}<br/>{type==='Lecture'?subjects.find(s=>s[0]===name)[2]:events[0][2]}</p>])}><div className="time">{times[i]}<small>{ends[i]}</small></div><div className="line"/><div className="detail"><b>{name}</b><small><UserRound/>{teacher}<MapPin/>{room}</small></div><em>{type}</em><ChevronRight size={16}/></button>):<p>No lectures scheduled.</p>}
const date=new Date(today.getFullYear(),today.getMonth()+month,1)
function calendar(){return <><div className="bar"><h3>{fmt(date,{month:'long',year:'numeric'})}</h3><button aria-label="Previous month" onClick={()=>M(month-1)}><ChevronLeft/></button><button aria-label="Next month" onClick={()=>M(month+1)}><ChevronRight/></button></div><div className="grid">{'Su Mo Tu We Th Fr Sa'.split(' ').map(x=><small key={x}>{x}</small>)}{Array.from({length:Math.ceil((date.getDay()+new Date(date.getFullYear(),date.getMonth()+1,0).getDate())/7)*7},(_,i)=>{
const d=new Date(date.getFullYear(),date.getMonth(),i-date.getDay()+1),items=all.filter(([n])=>key(day(n))===key(d))
return <button key={i} onClick={()=>P([key(d),<>{listing(items)}{schedule(Math.round((d-day())/86400000))}</>])} className={(key(d)===key(today)?'today':d.getMonth()!==date.getMonth()?'dim':'')+(items.length?' dot '+(items[0][1].includes('holiday')?'holiday':''):'')}>{d.getDate()}</button>})}</div><div className="legend"><span>Event / Exam</span><span>Holiday</span></div></>}
const stats=faculty?[[School,'My classes',3,12],[Users,'Students',8,10],[ScanFace,'Present today',logs[logKey]?.length??'–',11],[FileText,'Upcoming exams',6,4]]:[[CalendarCheck,'Attendance',rate,2],[ChartNoAxesCombined,'CGPA',gpa,5],[LibraryBig,'Subjects','06',3],[NotebookPen,'Upcoming exams','06',4]]
function dashboard(){if(chair)return <><section className="hero"><Campus/><div><h1>Academic Chairperson</h1><p>Manage faculty and review trimester results.</p><div className="info">PGDM 2026–28 · Trimester {term}</div></div></section><div className="stats">{[[School,'Faculty',staff.length,18],[Users,'Students',people.length,10],[LibraryBig,'Subjects',subjects.length,3],[GraduationCap,'Results',Object.keys(marks).filter(k=>k.startsWith(term+',')).length,5]].map(([Icon,title,value,target],i)=><button key={title} className={'card stat c'+i} onClick={()=>go(target)}><span><Icon/></span><div>{title}<b>{value}</b></div></button>)}</div><section className="card"><div className="bar"><h2>Teaching assignments</h2><button className="link" onClick={()=>go(18)}>Manage <ArrowRight/></button></div>{subjects.map(([name,f])=><div className="row" key={name}>{name}<b>Dr. {f}</b></div>)}</section></>
return <><section className="hero"><Campus/><div><h1>Welcome back, {faculty?'Dr. '+activeTeacher.split(' ')[0]:'Aarav'}! <span>👋</span></h1><p>{faculty?'Here’s your teaching schedule and class overview.':'Here’s your academic overview for today.'}</p><div className="info"><GraduationCap/> PGDM 2026–28 <i/> {faculty?'Sections A, B, C':'Section A'} <i/> Trimester {term}</div></div></section>
<div className="stats">{stats.map(([Icon,label,value,target],i)=><button key={label} className={'card stat c'+i} onClick={()=>go(target)}><span><Icon/></span><div>{label}<b>{value}</b></div><svg viewBox="0 0 80 40"><defs><linearGradient id={'g'+i} x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs><path d={['M0 29Q9 29 14 20T29 19T46 15T61 11T79 3','M0 30L13 23L24 26L39 13L51 19L64 9L72 11L79 4','M0 29Q8 16 16 21T32 16T49 13T66 10L79 4','M0 26L12 20L23 27L38 12L50 19L66 8L79 14'][i]+' V40H0'} fill={'url(#g'+i+')'} stroke="currentColor" strokeWidth="2" strokeDasharray="98 200"/></svg></button>)}</div>
<div className="columns"><section className="card"><div className="bar"><h2>Today’s Schedule</h2><button className="link" onClick={()=>go(1)}>View timetable <ArrowRight/></button></div>{schedule(0)}</section><section className="card"><div className="bar"><h2>Academic Calendar</h2><button aria-label="Open calendar" onClick={()=>go(9)}><CalendarDays/></button></div>{calendar()}</section></div>
<section className="card"><div className="bar"><h2>Upcoming Events</h2><button className="link" onClick={()=>go(7)}>View all <ArrowRight/></button></div>{listing(events.slice(1,4))}</section></>}
function content(){
switch(page){
case 1:return <><div className="bar"><button onClick={()=>D(offset-1)}><ChevronLeft/></button><h3>{key(day(offset))}</h3><button onClick={()=>D(offset+1)}><ChevronRight/></button><button onClick={()=>D(0)}>Today</button></div>{schedule(offset)}</>
case 2:return <><h2>{rate} overall attendance</h2><p>Standard minimum: 80% in each course. Higher requirements and PAC exceptions may apply (Annexure F).</p>{subjects.map(([name],i)=><div className="row" key={name}>{name}<b>{counts(i).join(' / ')} sessions · {Math.round(100*counts(i)[0]/counts(i)[1])}% {counts(i)[0]<.8*counts(i)[1]?'· Below 80%':''}</b></div>)}</>
case 12:return ['A','B','C'].map(c=><div key={c} className="row"><div><b>PGDM · Section {c}</b><small>{assigned.map(s=>s[0]).join(' · ')}</small></div><button onClick={()=>go(1)}>View timetable <ChevronRight/></button></div>)
case 3:case 8:return (faculty?assigned:subjects).map(([name,f,topic,note])=><div className="row" key={name}><div><b>{name}</b><small>Dr. {f} · PGDM {faculty?'A, B, C':'A'} · 3 credits</small>{page!==8&&<p>{topic}</p>}</div>{page===8?<span>{f.toLowerCase().replace(' ','.')}@example.edu</span>:<button onClick={()=>P([name,<><h3>{topic}</h3><p>{note}</p></>])}>Exam notes <ChevronRight/></button>}</div>)
case 4:return <>{listing(exams)}<button className="primary" onClick={()=>go(3)}>Browse exam notes</button></>
case 5:return <>{(faculty||chair)&&<select aria-label="Student results" value={student} onChange={e=>U(+e.target.value)}>{studentOptions(people)}</select>}
<h3>{people[idx]} · Section {section(idx)}</h3>
<div className="sectionHead">QPI {average(results)} · CGPA {gpa} / 6 · F grades {results.filter(r=>!r.points).length}</div>
{results.map(r=><div className="row" key={r.name}><div><b>{r.name}</b><small>{r.published?'Published':'Sample'} · Internal {r.internal}% · End-term {r.end}%</small>{r.note&&<small className="warning">{r.note}</small>}</div><b>{r.total}/100 · {r.letter} ({r.points})</b></div>)}
<div className="sectionHead">Placement · {!eligible?'Academic hold':approved?'Certified':'Awaiting chairperson certification'}</div>
{chair&&<><p>Check attendance, SIP and any pending dues before certifying. CGPA must be at least 3.0 with no outstanding F grades (Annexure E).</p><button className="primary" disabled={!eligible} onClick={()=>certify({...certificates,[[term,id(idx)]]:approved?null:signature})}>{approved?'Revoke certification':'Certify placement eligibility'}</button></>}
<p>Annexures C and D · A+ ≥75, A ≥70, B+ ≥65, B ≥60, C+ ≥55, C ≥50, F below 50. Internal and end-term scores must each reach 50%. Attendance is a separate requirement. All demo courses carry three credits. Contact the faculty within one week for clarification.</p></>
case 7:return listing(events)
case 9:return <div className="columns"><div>{calendar()}</div><div>{listing(all)}</div></div>
case 10:return <Sections people={people} view={r=>P([r.name,profile(r.i)])}/>
case 18:return <FacultyManager {...{staff,save:saveStaff,subjects,term,assignments,assign}}/>
case 19:return <Marks {...{term,assigned,people,marks,save:saveMarks}}/>
case 11:return <><h3>PGDM · {key(today)}</h3><select aria-label="Section" value={group} onChange={e=>G(e.target.value)}>{['A','B','C'].map(c=><option key={c} value={c}>Section {c}</option>)}</select> <select value={subject} onChange={e=>B(+e.target.value)}>{assigned.map(([name],i)=><option value={i} key={name}>{name}</option>)}</select><Attendance key={logKey} people={people.filter((_,i)=>section(i)===group)} existing={logs[logKey]} save={v=>{const next={...logs,[logKey]:v};localStorage.logs=JSON.stringify(next);L(next)}}/></>
case 13:return chair?<p>Academic Chairperson · Nande Campus</p>:admin?<p>Admission Office · Nande Campus · PGDM 2027–29</p>:faculty?<p>{user} · PGDM A, B, C</p>:profile(0)
}}
function ask(q){
 if(admin){H([...messages,{q,text:/placement|drive/i.test(q)?'Open Placements to manage drives and review student applications.':replyRef.current?.(q)||'Loading admissions…',page:/placement|drive/i.test(q)?6:undefined}]);return}
 const result=answer(q,{faculty:faculty||chair,results,day,fmt,lessons,times,now,subjects,assigned,events,exams,rate,counts,gpa,term,previous:messages.at(-1)?.topic})
 H([...messages,{q,...result}])
}
const tabs=chair?[[0,'Home',LayoutDashboard],[18,'Faculty',School],[-1,'Assistant',Sparkles],[5,'Results',GraduationCap],[-2,'More',Ellipsis]]:[[0,'Home',LayoutDashboard],[admin?16:1,admin?'GDPI':'Timetable',Clock3],[-1,'Assistant',Sparkles],[admin?14:faculty?11:2,admin?'Applications':'Attendance',ClipboardCheck],[-2,'More',Ellipsis]]
return <><aside className={open?'open':''}><div className="brand"><img src="/logo.jpg"/><div>ISB&amp;M<small>Campus Portal</small></div></div>
<div className="roleBadge">{chair?"Academic Chairperson portal":admin?"Admission portal":faculty?"Faculty portal":"Student portal"}</div>
{groups.map((group,i)=><div key={i}><h5>{i?'Campus':admin?'Admissions':'Academics'}</h5>{group.map(j=>{const Icon=icons[j];return <button key={j} className={'nav '+(page===j?'active':'')} onClick={()=>go(j)}><Icon/>{j===8?'Faculty Directory':sections[j]}</button>})}</div>)}
<button className="nav bottom" onClick={()=>go(13)}><UserRound/>My Profile</button><button className="nav signout" onClick={logout}>Sign out</button></aside>
{open&&<div className="shade" onClick={()=>O(false)}/>}
<main><header><button className="mobile" onClick={()=>O(true)}><Menu/></button><h2>{sections[page]}</h2><div className="date"><CalendarDays/>{fmt(today,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</div><button className="bell" aria-label="Notifications" onClick={()=>P(['Notifications',admin?<p>{replyRef.current?.('summary')}</p>:listing(all.slice(0,3))])}><Bell/></button><button className="user" onClick={()=>go(13)}><span>{chair?'AC':admin?'AD':faculty?activeTeacher.split(' ').map(n=>n[0]).join(''):'AS'}</span><div>{user}<small>{chair?'Chairperson':admin?'Admission':faculty?'Faculty':id(0)}</small></div><ChevronDown/></button></header>
<article>
{admin&&<div hidden={page===6||page===13}>
 {page===0&&<><div className="bar intro"><h2>Admission Overview</h2></div><section className="hero adminHero"><Campus/><div><h1>Welcome back! 👋</h1><p>Here’s your admissions overview for today.</p><div className="info"><GraduationCap/>PGDM 2027–29 <i/> Nande Campus</div></div></section></>}
 <Module><Admin activeNav={adminPages[page]} setActiveNav={name=>go(Number(Object.keys(adminPages).find(k=>adminPages[k]===name)))} replyRef={replyRef}/></Module>
</div>}
{page===6?<Module><Placement account={account} progress={progress(0)} term={term}/></Module>:admin?page===13?<section className="card">{content()}</section>:null:<div key={page+'-'+term} className="academicPage"><div className="bar intro"><h2>{page?sections[page]:chair?'Academic Overview':faculty?'Faculty Overview':'Student Overview'}</h2><label className="term"><CalendarDays/><select aria-label="Trimester" value={term} onChange={e=>{T(+e.target.value);B(0);H([]);D(0);M(0)}}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>Trimester {n}</option>)}</select><ChevronDown/></label></div>{faculty&&<label className="teacher">Faculty view <select aria-label="Faculty view" value={activeTeacher} onChange={e=>{pickTeacher(e.target.value);B(0);H([])}}>{[...new Set(subjects.map(s=>s[1]))].map(f=><option key={f} value={f}>Dr. {f}</option>)}</select></label>} {page?<section key={activeTeacher} className="card">{content()}</section>:dashboard()}</div>}
</article></main>
{modal&&<div className="shade modal" onClick={()=>P(null)}><section className="card" onClick={e=>e.stopPropagation()}><div className="bar"><h2>{modal[0]}</h2><button onClick={()=>P(null)}><X/></button></div>{modal[1]}</section></div>}
<nav className="phoneTabs" aria-label="Mobile navigation">{tabs.map(([id,label,Icon])=>{
 const selected=chat?id===-1:open?id===-2:id===page||id===-2&&!tabs.some(([n])=>page===n)
 return <button key={id} aria-current={selected?'page':undefined} onClick={()=>{if(id===-1){O(false);C(!chat)}else{C(false);if(id===-2)O(!open);else go(id)}}}><Icon/>{label}</button>
})}</nav>
{chat&&<Assistant {...{messages,ask,go,term,faculty,admin,chair}} close={()=>C(false)} reset={()=>H([])}/>}
<button aria-label="Chat" className="float" onClick={()=>C(!chat)}>{chat?<X/>:<Sparkles/>}</button></>}
createRoot(document.getElementById('root')).render(<App/>)

