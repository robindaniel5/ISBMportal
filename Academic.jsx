import {sectionNames,section} from './sections'
import Csv from './Csv'
import {Directory,facultyNames} from './Faculty'
import React,{useState} from 'react'
import {Download,Upload,ChevronRight,UserPlus} from 'lucide-react'
export function useRecords(key,initial){
 const [data,set]=useState(()=>JSON.parse(localStorage.getItem(key)||'null')??initial)
 return [data,next=>{localStorage.setItem(key,JSON.stringify(next));set(next)}]
}
export {section}
export const id=i=>'PGDM26-0'+(41+i)
export const roster=(people,c)=>people.map((name,i)=>({name,i,id:id(i)})).filter(r=>section(r.i)===c)
export function groups(people){
 return [...sectionNames].map(c=><optgroup label={'Section '+c} key={c}>{roster(people,c).map(r=><option value={r.i} key={r.id}>{r.name}</option>)}</optgroup>)
}
export function Sections({people,view,info}){
 const [search,set]=useState(''),[choice,choose]=useState('')
 const q=search.trim().toLowerCase()
 return <><div className="tools"><input placeholder="Search name or ID" value={search} onChange={e=>set(e.target.value)}/><select aria-label="Filter section" value={choice} onChange={e=>choose(e.target.value)}><option value="">All sections</option>{[...sectionNames].map(c=><option value={c} key={c}>Section {c}</option>)}</select></div>
 {[...(choice||sectionNames)].map(c=>{
 const rows=roster(people,c).filter(r=>(r.name+r.id).toLowerCase().includes(q))
 return <section key={c}><h3 className="sectionHead">Section {c} · {rows.length} students</h3>
 <Csv name={"students-"+c} label={"Section "+c+" CSV"} rows={rows.map(r=>info(r.i))}/>{rows.length?rows.map(r=><button className="row" key={r.id} onClick={()=>view(r)}><b>{r.name}</b><span>{r.id}</span><ChevronRight/></button>):<p>No matching students</p>}</section>
 })}</>
}
export function grade({internal,end,total}){
 const points=internal<50||end<50||total<50?0:Math.min(6,1+Math.floor((total-50)/5))
 return {points,letter:['F','C','C+','B','B+','A','A+'][points],note:internal<50?'Internal below 50% · End-term ineligible':end<50?'End-term below 50% · Re-exam eligible':''}
}
export function result(marks,t,name,i,j){
 const n=54+(i*5+j*7+t)%32
 const scores=marks[[t,name,id(i)]]||{internal:n,end:n,total:n}
 return {...scores,...grade(scores),published:!!marks[[t,name,id(i)]]}
}
export function Marks({term,assigned,people,marks,save}){
 const [c,choose]=useState('A'),[course,pick]=useState(assigned[0][0]),[rows,set]=useState([]),[msg,say]=useState('')
 const members=roster(people,c),header='studentId,internal,endTerm'
 function clear(){set([]);say('')}
 const template=[header,...members.map(r=>r.id+',,')].join('\r\n')
 async function read(e){
 const file=e.target.files[0];if(!file)return
 e.target.value='';clear()
 try{
 const [head,...lines]=(await file.text()).trim().split(/\r?\n/).filter(x=>x.trim())
 if(head.trim()!==header||!lines.length)throw Error('Use the template header and at least one record.')
 const seen=new Set()
 const preview=lines.map((line,index)=>{
 const fields=line.split(',').map(x=>x.trim()),key=fields.shift()
 const student=members.find(r=>r.id===key)
 if(!student||seen.has(key))throw Error('Row '+(index+2)+' has a duplicate ID or an ID outside Section '+c+'.')
 if(fields.length!==2||fields.some(x=>!/^\d+(\.\d+)?$/.test(x)||Number(x)>100))throw Error('Row '+(index+2)+' needs two scores from 0 to 100.')
 seen.add(key)
 const [internal,end]=fields.map(Number),total=Number(((internal*70+end*30)/100).toFixed(4))
 return {student,scores:{internal,end,total}}
 })
 set(preview)
 }catch(err){say(err.message)}
 }
 function publish(){
 const next={...marks}
 rows.forEach(({student,scores})=>next[[term,course,student.id]]=scores)
 save(next);say('Published '+rows.length+' results for '+course+' · Section '+c+'.');set([])
 }
 return <><h3>Course marks · Trimester {term}</h3>
 <div className="tools"><select aria-label="Section" value={c} onChange={e=>{clear();choose(e.target.value)}}>{[...sectionNames].map(x=><option key={x} value={x}>Section {x}</option>)}</select>
 <select aria-label="Subject" value={course} onChange={e=>{clear();pick(e.target.value)}}>{assigned.map(([name])=><option key={name}>{name}</option>)}</select></div>
 <Csv label="Published marks CSV" name={course+"-"+c+"-T"+term} rows={members.map(r=>({ID:r.id,Name:r.name,Section:c,Subject:course,Trimester:term,...(marks[[term,course,r.id]]||{internal:"",end:"",total:""})}))}/><p>Enter internal and end-term percentages. The course total uses 70% internal and 30% end-term (Annexure A). Remove any unused rows. Publishing replaces the listed students’ marks for this subject and trimester.</p>
 <div className="tools"><a className="download" download={'marks-T'+term+'-'+c+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(template)}><Download/>CSV template</a><input aria-label="Upload marks CSV" type="file" accept=".csv" onChange={read}/></div>
 <p role="status">{msg}</p>
 <h3>{rows.length?'Check marks before publishing':'Class list'}</h3>
 {rows.length?rows.map(({student,scores})=><div key={student.id} className="row"><div>{student.name}<small>Internal {scores.internal}% · End-term {scores.end}%</small></div><b>{scores.total}/100 · {grade(scores).letter}</b></div>):members.map(r=><div className="row" key={r.id}>{r.name}<span>{r.id}</span></div>)}
 {rows.length>0&&<button className="primary" onClick={publish}><Upload/>Publish marks</button>}</>
}
export function FacultyManager({staff,save,subjects,term,assignments,assign}){
 const [error,say]=useState('')
 function add(e){
 e.preventDefault()
 const name=e.target.elements.person.value.trim()
 if(!name||staff.some(n=>n.toLowerCase()===name.toLowerCase()))return say('Enter a unique faculty name.')
 save([...staff,name]);say('Added '+name+'. Assign a subject below.');e.target.reset()
 }
 function teacherFor(course,index,sectionName,sectionIndex){
  const savedFor=name=>assignments[[term,course,name]]||(name==='A'&&assignments[[term,course]])||null
  const saved=savedFor(sectionName)
  if(saved)return saved
  const reserved=new Set(sectionNames.map(savedFor).filter(Boolean)),used=new Set()
  for(let i=0;i<=sectionIndex;i++){
   const sectionSaved=savedFor(sectionNames[i])
   if(sectionSaved){used.add(sectionSaved);continue}
   const start=(index*sectionNames.length+i)%staff.length
   const choice=Array.from({length:staff.length},(_,offset)=>staff[(start+offset)%staff.length]).find(name=>!reserved.has(name)&&!used.has(name))||staff[start]
   if(i===sectionIndex)return choice||subjects[index][1]
   used.add(choice)
  }
  return subjects[index][1]
 }
 function setTeacher(course,index,sectionName,sectionIndex,value){
  const assignedElsewhere=sectionNames.some((other,otherIndex)=>other!==sectionName&&teacherFor(course,index,other,otherIndex)===value)
  if(assignedElsewhere){say(value+' is already assigned to '+course+' in another section. Choose a different faculty member.');return}
  say('');assign({...assignments,[[term,course,sectionName]]:value})
 }
 return <><form className="tools" onSubmit={add}><input name="person" placeholder="Faculty name" maxLength={65} required/><button className="primary"><UserPlus/> Add faculty</button></form><p role="status">{error}</p>
 <h3>Section-wise teaching assignments · Trimester {term}</h3><p>Each faculty member can teach a subject in one section. Assignments are saved on this device.</p>
 {subjects.map(([course],index)=><section className="facultyCourse" key={course}><h4>{course}</h4><div className="sectionAssignments">{sectionNames.map((sectionName,sectionIndex)=>{
  const current=teacherFor(course,index,sectionName,sectionIndex)
  const usedElsewhere=sectionNames.filter(other=>other!==sectionName).map(other=>teacherFor(course,index,other,sectionNames.indexOf(other)))
  return <label key={sectionName}>Section {sectionName}<select aria-label={course+' · Section '+sectionName} value={current} onChange={e=>setTeacher(course,index,sectionName,sectionIndex,e.target.value)}>{staff.filter(name=>name===current||!usedElsewhere.includes(name)).map(n=><option key={n}>{n}</option>)}</select></label>
 })}</div></section>)}
 <h3>Faculty directory</h3><Directory staff={staff} subjects={subjects} remove={n=>!subjects.some(s=>s[1]===n)&&!subjects.some((s,i)=>sectionNames.some((sectionName,sectionIndex)=>teacherFor(s[0],i,sectionName,sectionIndex)===n))&&!Object.values(assignments).includes(n)&&<button onClick={()=>save(staff.filter(x=>x!==n))}>Remove</button>}/></>
}
