import {sectionNames} from './sections'
import Csv from './Csv'
import Requests,{specialisation,SpecializationRoster} from './Requests'
import PlacementCell from './PlacementCell'
import PlacementCellDashboard from './PlacementCellDashboard'
import {Directory,facultyNames} from './Faculty'
import './info.css'
import ProgrammeInfo from './ProgrammeInfo'
import Credits,{creditSummary} from './Credits'
import Syllabus from './Syllabus'
import {createPortal} from 'react-dom'
import Assistant,{answer} from './Assistant'
import {Sparkles,Ellipsis} from 'lucide-react'
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {LayoutDashboard,CalendarDays,BookOpen,ClipboardCheck,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,Bell,ChevronRight,ChevronLeft,ChevronDown,Menu,X,Send,Clock3,MapPin,ArrowRight,CalendarCheck,LibraryBig,ChartNoAxesCombined,NotebookPen,MessagesSquare,UserRound,School,PanelLeft,Mic,Check} from 'lucide-react'
import '@fontsource-variable/inter'
import Campus from './Campus'
import Attendance,{campusDate,readPunches} from './Attendance'
import academicCss from './style.css?inline'
const people=['Aarav Sharma','Meera Patel','Ishaan Rao','Diya Kapoor','Kabir Shah','Ananya Sen','Rohan Jain','Sana Khan','Dev Menon','Tara Joshi','Ira Das','Nikhil Roy']
const courses=[
['Marketing Management',facultyNames[0],'Segmentation, targeting and positioning','Group buyers by need, choose a viable segment and state a distinctive benefit. Practise a positioning statement for a new brand.'],
['Financial Accounting',facultyNames[12],'Journal entries and balance sheets','Assets equal liabilities plus equity. Record both sides of every transaction and reconcile the trial balance.'],
['Business Analytics',facultyNames[26],'Regression and forecasting','Interpret slope as the change in predicted output per unit of input. Evaluate forecasts on unseen observations.'],
['Organizational Behaviour',facultyNames[9],'Motivation and leadership','Compare intrinsic rewards with external incentives. Apply both approaches to a team with low morale.'],
['Operations Management',facultyNames[21],'Capacity and process design','The bottleneck limits throughput. Calculate each stage’s capacity before proposing extra resources.'],
['Managerial Economics',facultyNames[13],'Demand and elasticity','Divide percentage change in demand by percentage change in price. Absolute values above one indicate elastic demand.'],
['Consumer Behaviour',facultyNames[0],'Purchase decisions','Map need recognition, research, comparison, purchase and evaluation. Identify an influence at each stage.'],
['Strategic Management',facultyNames[0],'Industry analysis','Assess rivalry, entry barriers, substitutes and the bargaining power of buyers and suppliers.']]
const today=new Date(),day=(n=0)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+n),fmt=(d,opts={day:'numeric',month:'short'})=>d.toLocaleDateString('en-GB',opts),key=d=>d.toDateString()
const sections=['Dashboard','Timetable','Attendance','Syllabus','Examinations','Results','Placements','Events','Faculty Directory','Calendar & Events','Students','Attendance','My Classes','Profile','Applications','Admission Form','GDPI Calendar','Selected List','Manage Faculty','Upload Marks','Specialization','Apply for Internship & Placement']
const icons=[LayoutDashboard,Clock3,ClipboardCheck,BookOpen,FileText,GraduationCap,BriefcaseBusiness,PartyPopper,Users,CalendarDays,Users,Clock3,School,UserRound,Users,NotebookPen,CalendarDays,GraduationCap,School,NotebookPen,GraduationCap,BriefcaseBusiness]
const times=['09:00 AM','10:45 AM','01:00 PM','02:45 PM','04:15 PM'],ends=['10:15 AM','12:00 PM','02:15 PM','04:00 PM','05:30 PM']
import Login from './Login'
import Teaching,{teaching} from './Teaching'
const Admin = React.lazy(()=>import('./Admin'))
const Placement=React.lazy(()=>import('./Placement'))
function App(){

 const [account,set]=useState(null)
 function logout(){window.scrollTo(0,0);set(null)}
 return <><style>{academicCss}</style>{account==='cell'?<PlacementCell logout={logout}/>:account?<Portal account={account} faculty={account==='faculty'} logout={logout}/>:<Login enter={set}/>}</>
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
const [extraStaff,saveStaff]=useRecords('portalStaff',[])
const staff=[...new Set([...facultyNames,...extraStaff])]
const [assignments,assign]=useRecords('teachingAssignments',{})
const [certificates,certify]=useRecords('placementApprovals',{})
const [marks,saveMarks]=useRecords('courseResults',{})
const [teacher,pickTeacher]=useState(courses[0][1])
const [requests,saveRequests]=useRecords('specializationRequests',[])
const groups=chair?[[0,2,4,5,18,10,20,3],[9,6]]:admin?[[0,14,15,16]]:faculty?[[0,1,10,11,19,3,4,5],[9,6]]:[[0,1,2,3,4,5,20,21],[9,8]]
const [page,setPage]=useState(0),[term,T]=useState(2),[offset,D]=useState(0),[month,M]=useState(0),[open,O]=useState(false),[modal,P]=useState(null),[chat,C]=useState(false),[messages,H]=useState([]),[search,S]=useState(''),[student,U]=useState(0),[punches,update]=useState(readPunches),[subject,B]=useState(0)
const [syllabusView,changeView]=useState('media')
function go(i){if(i===7)i=9;if(i===3)changeView('media');C(false);if(i!==13&&!groups.flat().includes(i))return;setPage(i);O(false);P(null);D(0);M(0);S('');window.scrollTo(0,0)}
const assignmentSection=faculty?group:section(0)
const subjects=curriculum(term).map(([name,f,...rest])=>[name,assignments[[term,name,assignmentSection]]||(assignmentSection==='A'&&assignments[[term,name]])||f,...rest])
const activeTeacher=subjects.some(s=>s[1]===teacher)?teacher:subjects[0][1]
const assigned=faculty?subjects.filter(s=>s[1]===activeTeacher):[subjects[0]]
const user=chair?'Academic Chairperson':admin?'Admission Office':faculty?activeTeacher:people[0],idx=faculty||chair?student:0
const events=[[0,'Guest Talk: Building a Brand','Riya Malhotra · Main Auditorium · 01:00 PM'],[term,'Deloitte placement drive','Auditorium · 10:00 AM · Business Analyst'],[term+3,'Cultural Fest','Amphitheatre · 05:00 PM'],[term+6,'Inter-college basketball','Sports ground · 04:00 PM'],[term+9,'Campus holiday','No lectures scheduled']]
const exams=subjects.map(([name],i)=>[10+term+i*2,name+' exam','10:00 AM – 12:00 PM · Hall '+(i+1)])
const all=[...events,...exams]
function list(n){return teaching(day(n),assigned,n===events[4][0])}
function openLecture(l,n){
 P([l.course[0],<><h3>PGDM · Section {l.section} · Room {l.room}</h3><p>{key(day(n))} · {times[l.slot]} – {ends[l.slot]}</p><p>{l.course[2]}</p>{n===0&&<button className="primary" onClick={()=>{G(l.section);B(assigned.indexOf(l.course));go(11)}}>My attendance</button>}</>])
}
function lessons(n){
 if(n===events[4][0]||day(n).getDay()===0)return []
 if(faculty)return list(n).map(l=>[l.course[0]+' · Section '+l.section+' · Room '+l.room,l.slot])
 const others=subjects.filter(s=>s!==list(n)[0].course)
 return [list(n)[0].course,...[0,1,2].map(i=>others[((n+i)%others.length+others.length)%others.length])].map((s,i)=>!faculty&&!n&&i===2?[events[0][1],'Riya Malhotra','Main Auditorium','Guest Talk']:[s[0],s[1],'Room '+(201+i*2),'Lecture'])
}
const owner=faculty?'faculty:'+activeTeacher:'student:'+id(0)
React.useEffect(()=>{
 const sync=()=>update(readPunches())
 window.addEventListener('storage',sync)
 return ()=>window.removeEventListener('storage',sync)
},[])
const completedToday=punches.filter(r=>r.owner===owner&&r.term===term&&r.out&&campusDate(r.start)===campusDate()).length
function counts(i){
 const done=punches.filter(r=>r.owner==='student:'+id(0)&&r.term===term&&r.out&&r.course===subjects[i][0]).length
 return [[18,17,19,16,18,17][i]+term%3-2+done,20+done]
}
const attendance=<Attendance key={owner+term+(faculty?group:'')} owner={owner} user={user} term={term} faculty={faculty} courses={(faculty?[assigned[subject]||assigned[0],...assigned]:subjects).map(s=>s[0])} initialSection={faculty?group:'A'} punches={punches} update={update}/>
const totals=subjects.reduce(([a,b],_,i)=>[a+counts(i)[0],b+counts(i)[1]],[0,0])
const rate=(100*totals[0]/totals[1]).toFixed(1)+'%',records=(t,i)=>curriculum(t).map(([name],j)=>({name,...result(marks,t,name,i,j)}))
const results=records(term,idx)
const [awards,saveAwards]=useRecords('approvedCredits',{})
const credits=creditSummary(records,idx,term,awards)
const average=rows=>(rows.reduce((sum,r)=>sum+r.points,0)/rows.length).toFixed(2)
const progress=i=>{
 const rows=Array.from({length:term},(_,j)=>records(j+1,i)).flat()
 const gpa=average(rows)
 const eligible=Number(gpa)>=3&&!rows.some(r=>!r.points)
 const signature=JSON.stringify(rows)
 return {gpa,eligible,signature,approved:eligible&&certificates[[term,id(i)]]===signature}
}
const {gpa,eligible,signature,approved}=progress(idx)
const studentInfo=i=>({Name:people[i],'Student ID':id(i),Programme:'PGDM · 2026–28 · Section '+section(i),Major:specialisation(requests,i).major,Minor:specialisation(requests,i).minor,City:['Pune','Ahmedabad','Mumbai','Delhi','Surat','Kolkata','Indore','Lucknow','Kochi','Nagpur','Kolkata','Pune'][i],Email:people[i].toLowerCase().replace(' ','.')+'@example.edu',Phone:'+91 98XXX 0000'+i,Trimester:term})
function resultRows(i){
 const credit=creditSummary(records,i,term,awards)
 return records(term,i).map(r=>({ID:id(i),Name:people[i],Section:section(i),Trimester:term,Subject:r.name,Internal:r.internal,End:r.end,Total:r.total,Grade:r.letter,Points:r.points,Status:r.published?'Published':'Sample',QPI:average(records(term,i)),CGPA:progress(i).gpa,Credits:credit.total,Required:160}))
}
function chairAttendance(){
 const rows=punches.filter(r=>r.term===term).sort((a,b)=>b.start-a.start)
 const students=people.map((name,i)=>({type:'Student',name,identifier:id(i),owner:'student:'+id(i)}))
 const teachers=staff.map(name=>({type:'Faculty',name,identifier:'',owner:'faculty:'+name}))
 const roster=[...students,...teachers].map(person=>{
  const sessions=rows.filter(r=>r.owner===person.owner)
  return {...person,sessions,last:sessions[0]}
 })
 const report=roster.map(person=>({Type:person.type,Name:person.name,ID:person.identifier,Trimester:term,Sessions:person.sessions.length,Subjects:[...new Set(person.sessions.map(r=>r.course))].join('; '),LastAttendance:person.last?new Date(person.last.start).toLocaleString('en-IN'):'No recorded punches'}))
 const list=(title,items)=> <section><div className="bar"><h3>{title}</h3><b>{items.filter(p=>p.sessions.length).length} with records · {items.length} total</b></div>{items.map(person=><div className="row" key={person.owner}><div><b>{person.name}</b><small>{person.identifier?person.identifier+' · ':''}Trimester {term} · {person.sessions.length} attendance sessions{person.sessions.length?' · '+[...new Set(person.sessions.map(r=>r.course))].join(', '):' · No recorded punches'}</small></div><span>{person.last?new Date(person.last.start).toLocaleString('en-IN'):'No records'}</span></div>)}</section>
 return <><div className="bar"><div><h2>Attendance overview · Trimester {term}</h2><p>Student and faculty class attendance</p></div><Csv name={'attendance-T'+term} label="Attendance CSV" rows={report}/></div><div className="stats"><div className="card stat"><span><Users/></span><div>Students<b>{students.length}</b></div></div><div className="card stat"><span><School/></span><div>Faculty<b>{teachers.length}</b></div></div><div className="card stat"><span><Clock3/></span><div>Punch records<b>{rows.length}</b></div></div></div><div className="columns"><div>{list('Student attendance',roster.filter(p=>p.type==='Student'))}</div><div>{list('Faculty attendance',roster.filter(p=>p.type==='Faculty'))}</div></div></>
}
function profile(i){return <><Csv name={id(i)} rows={[studentInfo(i)]}/>{Object.entries(studentInfo(i)).map(([k,v])=><div className="row" key={k}>{k}<b>{v}</b></div>)}</>}
function listing(list){return list.length?list.map(([n,name,info])=><div className="row" key={name}><strong>{fmt(day(n))}</strong><div style={{flex:1}}><b>{name}</b><small>{info}</small></div></div>):<p>No events scheduled.</p>}
function schedule(n){if(faculty)return <Teaching {...{day,n,list,now,times,ends}} open={openLecture} preview={page===0&&!modal}/>;return lessons(n).length?lessons(n).slice(0,page===0&&!modal?3:undefined).map(([name,teacher,room,type],i)=><button key={name} className={'lesson c'+i} onClick={()=>P([name,<p>{fmt(day(n))} · {times[i]} – {ends[i]}<br/>{teacher} · {room}<br/>{type==='Lecture'?subjects.find(s=>s[0]===name)[2]:events[0][2]}</p>])}><div className="time">{times[i]}<small>{ends[i]}</small></div><div className="line"/><div className="detail"><b>{name}</b><small><UserRound/>{teacher}<MapPin/>{room}</small></div><em>{type}</em><ChevronRight size={16}/></button>):<p>No lectures scheduled.</p>}
const date=new Date(today.getFullYear(),today.getMonth()+month,1)
function eventCards(items){
 return <div className="eventCards">{items.map(([n,title,details])=>{
 const [category,Icon]=title.includes('holiday')?['Holiday',CalendarDays]:title.includes('drive')?['Placement',BriefcaseBusiness]:title.includes('Guest')?['Guest talk',Mic]:title.includes('exam')?['Exam',FileText]:title.includes('basketball')?['Sports',School]:['Culture',PartyPopper]
 return <button key={title} className="eventTile" data-kind={category} onClick={()=>P([title,<><h3>{key(day(n))}</h3><p>{details}</p></>])}>
 <span className="eventDate">{fmt(day(n),{month:'short'})}<b>{day(n).getDate()}</b></span>
 <span className="eventCopy"><span><Icon size={14}/>{category}</span><b>{title.replace('Guest Talk: ','')}</b><small>{details}</small></span>
 <ChevronRight size={16}/></button>
 })}</div>
}
function calendar(){return <><div className="bar"><h3>{fmt(date,{month:'long',year:'numeric'})}</h3><button aria-label="Previous month" onClick={()=>M(month-1)}><ChevronLeft/></button><button aria-label="Next month" onClick={()=>M(month+1)}><ChevronRight/></button></div><div className="grid">{'Su Mo Tu We Th Fr Sa'.split(' ').map(x=><small key={x}>{x}</small>)}{Array.from({length:Math.ceil((date.getDay()+new Date(date.getFullYear(),date.getMonth()+1,0).getDate())/7)*7},(_,i)=>{
const d=new Date(date.getFullYear(),date.getMonth(),i-date.getDay()+1),items=all.filter(([n])=>key(day(n))===key(d))
return <button key={i} onClick={()=>P([key(d),<>{listing(items.filter(item=>item!==events[0]||faculty||!lessons(0).length))}{schedule(Math.round((d-day())/86400000))}</>])} className={(key(d)===key(today)?'today':d.getMonth()!==date.getMonth()?'dim':'')+(items.length?' dot '+(items[0][1].includes('holiday')?'holiday':''):'')}>{d.getDate()}</button>})}</div><div className="legend"><span>Event / Exam</span><span>Holiday</span></div></>}
const stats=faculty?[[School,'Classes today',list(0).length,1],[Users,'Students',8,10],[Clock3,'Classes logged',completedToday,11],[FileText,'Upcoming exams',6,4]]:[[CalendarCheck,'Attendance',rate,2],[ChartNoAxesCombined,'CGPA',gpa,5],[GraduationCap,'Results',results.length+' courses',5],[NotebookPen,'Upcoming exams','06',4]]
const enrolledSpecializations=['Marketing','Finance','Supply Chain','HR','Media & Comm','Business Analytics'].map(name=>{
 const normalize=value=>value==='Human Resources'?'HR':value==='Logistics & SCM'?'Supply Chain':value
 const students=people.filter((_,i)=>normalize(specialisation(requests,i).major)===name)
 return {name,students}
})
function dashboard(){if(chair)return <><section className="hero"><Campus/><div><h1>Academic Chairperson</h1><p>Review attendance, examinations, results, faculty and specializations.</p><div className="info">PGDM 2026–28 · Nande Campus</div></div></section><div className="stats chairStats">{[[School,'Faculty',staff.length,18],[Users,'Students',people.length,10],[GraduationCap,'Specializations',6,20]].map(([Icon,title,value,target],i)=><button key={title} className={'card stat c'+i} onClick={()=>go(target)}><span><Icon/></span><div>{title}<b>{value}</b></div></button>)}</div><section className="card"><div className="bar"><h2>Students by specialization</h2><button className="link" onClick={()=>go(20)}>View student roster <ArrowRight/></button></div><p>Students enrolled in each major specialization.</p>{enrolledSpecializations.map(({name,students})=><div className="row" key={name}><div><b>{name} · {students.length} {students.length===1?'student':'students'}</b><small>{students.length?students.join(', '):'No students currently enrolled'}</small></div></div>)}</section><section className="card"><div className="bar"><h2>Section A teaching assignments</h2><button className="link" onClick={()=>go(18)}>Manage by section <ArrowRight/></button></div>{subjects.map(([name,f])=><div className="row" key={name}><div><b>{name}</b><small>Section A</small></div><b>{f}</b></div>)}</section></>
return <><section className="hero"><Campus/><div><h1>Welcome back, {faculty?activeTeacher.replace(/^(Dr|Prof)\. /,'').split(' ')[0]:'Aarav'}! <span>👋</span></h1><div className="info"><GraduationCap/> PGDM 2026–28 <i/> {faculty?'Sections A–E':'Section A'} </div></div></section>
<div className="stats">{stats.map(([Icon,label,value,target],i)=><button key={label} className={'card stat c'+i} onClick={()=>go(target)}><span><Icon/></span><div>{label}<b>{value}</b></div></button>)}</div>
{!faculty&&<Credits data={credits} term={term} open={()=>go(5)}/>}
<div className="columns"><section className="card"><div className="bar"><h2>{faculty?'Next lecture':'Today’s Schedule'}</h2><button className="link" onClick={()=>go(1)}>View timetable <ArrowRight/></button></div>{schedule(0)}</section><section className="card"><div className="bar"><h2>Coming up</h2><button aria-label="Open calendar" onClick={()=>go(9)}><CalendarDays/></button></div>{listing(events.slice(1,4))}</section></div></>}
function content(){
switch(page){
case 1:return <>{faculty&&<p>Sections A–E · {assigned.map(s=>s[0]).join(', ')}</p>}<div className="bar"><button onClick={()=>D(offset-1)}><ChevronLeft/></button><h3>{key(day(offset))}</h3><button onClick={()=>D(offset+1)}><ChevronRight/></button><button onClick={()=>D(0)}>Today</button></div>{schedule(offset)}</>
case 2:return chair?chairAttendance():<>{attendance}<Csv name={id(0)+"-attendance-T"+term} label="Attendance CSV" rows={subjects.map(([Subject],i)=>({ID:id(0),Name:user,Trimester:term,Subject,Attended:counts(i)[0],Sessions:counts(i)[1]}))}/><h2>{rate} overall attendance</h2><p>Standard minimum: 80% in each course. Higher requirements and PAC exceptions may apply (Annexure F).</p>{subjects.map(([name],i)=><div className="row" key={name}>{name}<b>{counts(i).join(' / ')} sessions · {Math.round(100*counts(i)[0]/counts(i)[1])}% {counts(i)[0]<.8*counts(i)[1]?'· Below 80%':''}</b></div>)}</>
case 8:return <Directory staff={staff} subjects={subjects}/>
case 3:{const rows=(faculty?assigned:subjects).map(([name,f,topic,note])=><div className="row" key={name}><div><b>{name}</b><small>{f} · PGDM {faculty?'A–E':'A'} · 3 credits</small><p>{topic}</p></div><button onClick={()=>P([name,<><h3>{topic}</h3><p>{note}</p></>])}>Exam notes <ChevronRight/></button></div>)
return <Syllabus term={term} view={syllabusView} change={changeView}>{rows}</Syllabus>}
case 4:return <>{listing(exams)}<button className="primary" onClick={()=>{go(3);changeView('notes')}}>Browse exam notes</button></>
case 5:return <>{chair&&<>
 <div className="resultSections">{[...sectionNames].map((c,i)=><button key={c} aria-pressed={section(idx)===c} onClick={()=>U(people.findIndex((_,j)=>section(j)===c))}>Section {c}</button>)}</div>
 <div className="tools"><select aria-label="Section student" value={idx} onChange={e=>U(+e.target.value)}>{people.map((n,i)=>section(i)===section(idx)&&<option key={i} value={i}>{n} · {id(i)}</option>)}</select>
 <Csv label={'Section '+section(idx)+' results CSV'} name={'section-'+section(idx)+'-T'+term} rows={people.flatMap((_,i)=>section(i)===section(idx)?resultRows(i):[])}/></div></>}
 {faculty&&<select aria-label="Student results" value={student} onChange={e=>U(+e.target.value)}>{studentOptions(people)}</select>}
<div className="bar"><h3>{people[idx]} · Section {section(idx)}</h3><strong className="cgpaBadge">CGPA {gpa} / 6</strong><Csv name={id(idx)+"-results-T"+term} rows={resultRows(idx)}/></div>
<Credits data={credits} term={term} chair={chair} student={idx} awards={awards} save={saveAwards} records={records}/>
<div className="sectionHead">QPI {average(results)} · CGPA {gpa} / 6 · F grades {results.filter(r=>!r.points).length}</div>
{results.map(r=><div className="row" key={r.name}><div><b>{r.name}</b><small>{r.published?'Published':'Sample'} · Internal {r.internal}% · End-term {r.end}%</small>{r.note&&<small className="warning">{r.note}</small>}</div><b>{r.total}/100 · {r.letter} ({r.points})</b></div>)}
<div className="sectionHead">Placement · {!eligible?'Academic hold':approved?'Certified':'Awaiting chairperson certification'}</div>
{chair&&<><p>Check attendance, SIP and any pending dues before certifying. CGPA must be at least 3.0 with no outstanding F grades (Annexure E).</p><button className="primary" disabled={!eligible} onClick={()=>certify({...certificates,[[term,id(idx)]]:approved?null:signature})}>{approved?'Revoke certification':'Certify placement eligibility'}</button></>}
<p>Annexures C and D · A+ ≥75, A ≥70, B+ ≥65, B ≥60, C+ ≥55, C ≥50, F below 50. Internal and end-term scores must each reach 50%. Attendance is a separate requirement. All demo courses carry three credits. Contact the faculty within one week for clarification.</p></>
case 9:return <><div className="columns"><div>{calendar()}</div><div><h2>Campus events</h2>{eventCards(events)}</div></div><ProgrammeInfo area="Campus"/><ProgrammeInfo area="Support"/></>
case 20:return chair?<SpecializationRoster requests={requests} people={people}/>:<Requests {...{requests,save:saveRequests,people,chair,term}}/>
case 10:return <Sections info={studentInfo} people={people} view={r=>P([r.name,profile(r.i)])}/>
case 18:return <FacultyManager {...{staff,save:saveStaff,subjects,term,assignments,assign}}/>
case 19:return <Marks {...{term,assigned,people,marks,save:saveMarks}}/>
case 11:return attendance
case 13:return chair?<p>Academic Chairperson · Nande Campus</p>:admin?<p>Admission Office · Nande Campus · PGDM 2027–29</p>:faculty?<p>{user} · PGDM A–E</p>:profile(0)
}}
function ask(q){
 if(!admin&&/credit/i.test(q)){
 H([...messages,{q,text:faculty||chair?'Select a student in Results to review programme credits.':'You have earned '+credits.total+' of 160 credits through Trimester '+term+'. '+(160-credits.total)+' remaining.',page:5}]);return
 }
 if(/prospectus|scholarship|course fees?|instalments?|installments?|hostel|entrance exams?|gdpi cent|admission criteria|tuition|2027 intake/i.test(q)){
 const city=/gdpi cent/i.test(q)
 H([...messages,{q,text:admin?(city?'The GDPI calendar lists all 29 interview centres.':'Open the admission form for eligibility, seats, fees and scholarships.'):'Find the 2027 curriculum and credit requirements in Syllabus. For admissions and fees, contact admissions@isbm.ac.in.',page:admin?(city?16:15):3}]);return
 }
 if(admin){H([...messages,{q,text:/placement|drive/i.test(q)?'Open Placements to manage drives and review student applications.':replyRef.current?.(q)||'Loading admissions…',page:/placement|drive/i.test(q)?6:undefined}]);return}
 const result=answer(q,{faculty:faculty||chair,results,day,fmt,lessons,times,now,subjects,assigned,events,exams,rate,counts,gpa,term,previous:messages.at(-1)?.topic})
 H([...messages,{q,...result}])
}
const tabs=chair?[[0,'Home',LayoutDashboard],[2,'Attendance',ClipboardCheck],[4,'Examinations',FileText],[5,'Results',GraduationCap],[-2,'More',Ellipsis]]:[[0,'Home',LayoutDashboard],[admin?16:1,admin?'GDPI':'Timetable',Clock3],[-1,'Assistant',Sparkles],[admin?14:faculty?11:2,admin?'Applications':'Attendance',ClipboardCheck],[-2,'More',Ellipsis]]
return <><aside className={open?'open':''}><div className="brand"><img src="/logo.jpg"/><div>ISB&amp;M<small>Campus Portal</small></div></div>
{groups.map((group,i)=><div key={i}><h5>{i?'Campus':admin?'Admissions':'Academics'}</h5>{group.map(j=>{const Icon=icons[j];return <button key={j} className={'nav '+(tabs.some(([id])=>id===j)?'docked ':'')+(page===j?'active':'')} onClick={()=>go(j)}><Icon/>{j===20&&chair?'Specialization roster':sections[j]}</button>})}</div>)}
<button className="nav signout" onClick={logout}>Sign out</button></aside>
{open&&<div className="shade" onClick={()=>O(false)}/>}
<main><header><button className="mobile" onClick={()=>O(true)}><Menu/></button><h2>{sections[page]}</h2>{!admin&&page!==13&&<label className="term"><span>T{term}</span><CalendarDays/><select aria-label="Trimester" value={term} onChange={e=>{T(+e.target.value);B(0);H([]);D(0);M(0)}}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>Trimester {n}</option>)}</select><ChevronDown/></label>}<div className="date"><CalendarDays/>{fmt(today,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</div><button className="bell" aria-label="Notifications" onClick={()=>P(['Notifications',admin?<p>{replyRef.current?.('summary')}</p>:listing(all.slice(0,3))])}><Bell/></button><button className="user" aria-label="My Profile" onClick={()=>go(13)}><span>{chair?'AC':admin?'AD':faculty?activeTeacher.split(' ').map(n=>n[0]).join(''):'AS'}</span><div>{user}{!chair&&!admin&&<small>{faculty?'Faculty':id(0)}</small>}</div><ChevronDown/></button></header>
<article>
{admin&&<div hidden={page===6||page===13}>
 {page===0&&<><section className="hero adminHero"><Campus/><div><h1>Welcome back! 👋</h1><p>Here’s your admissions overview for today.</p><div className="info"><GraduationCap/>PGDM 2027–29 <i/> Nande Campus</div></div></section></>}
 <Module><Admin activeNav={adminPages[page]} setActiveNav={name=>go(Number(Object.keys(adminPages).find(k=>adminPages[k]===name)))} replyRef={replyRef}/></Module>
</div>}
{chair&&page===6?<Module><PlacementCellDashboard initialRole="admin"/></Module>:!faculty&&!chair&&!admin&&(page===6||page===21)?<Module><Placement studentAccount={{id:id(0),name:people[0],rollNo:id(0),campus:'Pune (Nande)',year:term>=4?'2nd Year (Final Placement)':'1st Year (Summer Internship)',cgpa:Number(progress(0).gpa),specialization:specialisation(requests,0).major,minor:specialisation(requests,0).minor}} specialization={specialisation(requests,0)} teacher={activeTeacher} account={account} progress={progress(0)} term={term}/></Module>:(page===6||page===21)?<Module><Placement specialization={specialisation(requests,0)} teacher={activeTeacher} account={account} progress={progress(0)} term={term}/></Module>:admin?page===13?<section className="card">{content()}</section>:null:<div key={page+'-'+term} className="academicPage">{faculty&&page!==5&&page!==6&&page!==13&&<div className="teacher"><label>Faculty view <select aria-label="Faculty view" value={activeTeacher} onChange={e=>{pickTeacher(e.target.value);B(0);H([])}}>{[...new Set(subjects.map(s=>s[1]))].map(f=><option key={f} value={f}>{f}</option>)}</select></label><label>Section <select aria-label="Faculty section" value={group} onChange={e=>{G(e.target.value);B(0);H([])}}>{[...sectionNames].map(c=><option key={c} value={c}>Section {c}</option>)}</select></label></div>} {page?<section key={activeTeacher+'-'+(faculty?group:'')} className="card">{content()}</section>:dashboard()}</div>}
</article></main>
{modal&&<div className="shade modal" onClick={()=>P(null)}><section className="card" onClick={e=>e.stopPropagation()}><div className="bar"><h2>{modal[0]}</h2><button onClick={()=>P(null)}><X/></button></div>{modal[1]}</section></div>}
<nav className="phoneTabs" aria-label="Mobile navigation">{tabs.map(([id,label,Icon])=>{
 const selected=chat?id===-1:open?id===-2:id===page||id===-2&&!tabs.some(([n])=>page===n)
 return <button key={id} aria-current={selected?'page':undefined} onClick={()=>{if(id===-1){O(false);C(!chat)}else{C(false);if(id===-2)O(!open);else go(id)}}}><Icon/>{label}</button>
})}</nav>
{chat&&<Assistant {...{messages,ask,term,faculty,admin,chair}} close={()=>C(false)} reset={()=>H([])} go={go}/>}
<button aria-label="Chat" className="float" onClick={()=>C(!chat)}>{chat?<X/>:<Sparkles/>}</button></>}
createRoot(document.getElementById('root')).render(<App/>)
