import React from 'react'
import {Sparkles,Send,X,ArrowRight,RotateCcw} from 'lucide-react'

// Local nearest-example intent classification using TF-IDF cosine similarity.
const examples={
 timetable:['schedule timetable today tomorrow','lecture lectures class classes room next','where do I go next','when am I teaching','what is on today','guest talk speaker'],
 exams:['exam exams examination examinations schedule','test tests paper dates hall','when is my next exam'],
 attendance:['attendance attend present absent missed percentage','punch check in out classroom photo location gps'],
 results:['results grades score marks cgpa gpa grade result'],
 syllabus:['syllabus topics study subject subjects courses revision','exam notes prepare revision'],
 faculty:['faculty teacher professor teaches instructor contact','who teaches'],
 placement:['placement placements application applications selected selection job recruitment hiring drives drive'],
 events:['events event campus extracurricular cultural fest basketball','holiday holidays break vacation'],
}
const words=s=>[...new Set(s.toLowerCase().match(/[a-z]+/g)||[])]
const docs=Object.entries(examples).flatMap(([type,rows])=>rows.map(row=>[type,words(row)]))
const weights=new Map(docs.flatMap(([,w])=>w).map(x=>[x,Math.log(1+docs.length/docs.filter(([,w])=>w.includes(x)).length)**2]))
function classify(q){
 const query=words(q)
 let best=0,intent
 for(const [type,row] of docs){
 const score=row.reduce((n,x)=>n+(query.includes(x)?weights.get(x):0),0)/Math.sqrt(row.reduce((n,x)=>n+weights.get(x),0))
 if(score>best){best=score;intent=type}
 }
 return intent
}
export function answer(question,data){
 const {faculty,day,fmt,lessons,times,now,subjects,assigned,events,exams,rate,counts,gpa,term,results,previous}=data
 const q=question.toLowerCase(),filter=subjects.find(([name])=>name.toLowerCase().split(' ').some(x=>x.length>4&&x!=='management'&&words(q).includes(x)))
 let topic=classify(q)
 if(/exam notes|revision/.test(q))topic='syllabus'
 if(/exam|test/.test(q)&&!/notes|revision|result|mark/.test(q))topic='exams'
 if(/guest talk/.test(q))topic='timetable'
 if(/holiday/.test(q))topic='events'
 if(!topic&&filter)topic=previous||'syllabus'
 if(!topic&&/what about|and when|where|next one/.test(q))topic=previous
 const reply=(text,page)=>({text,page,topic})
 const format=rows=>rows.map(([n,name,info])=>fmt(day(n))+' · '+name+'\n'+info).join('\n\n')
 const courses=(faculty?assigned:subjects).filter(s=>!filter||s===filter)
 switch(topic){
 case 'timetable':{
 const next=/next/.test(q),start=/tomorrow/.test(q)?1:0
 if(/guest talk/.test(q))return reply(format([events[0]]),7)
 for(let n=start;n<=start+(next?7:0);n++){
 const rows=lessons(n).flatMap(([name,slot,room],i)=>{
 const j=faculty?slot:i
 if(next&&!n&&[540,645,780,885][j]<=now.getHours()*60+now.getMinutes())return []
 if(filter&&!name.includes(filter[0]))return []
 return [times[j]+' · '+name+(faculty?'':' · '+room)]
 })
 if(rows.length)return reply(fmt(day(n),{weekday:'long',day:'numeric',month:'short'})+'\n'+(next?rows[0]:rows.join('\n')),1)
 }
 return reply('No matching lectures scheduled '+(next?'in the next week.':start?'tomorrow.':'today.'),1)
 }
 case 'attendance':return reply((faculty?'':filter?filter[0]+' · '+counts(subjects.indexOf(filter)).join(' of ')+' sessions attended. ':'Your overall attendance is '+rate+'. ')+'Choose your subject, upload your classroom photo and tap Punch in. Allow location access. Tap Punch out before leaving campus.',faculty?11:2)
 case 'exams':{const rows=exams.filter(([,name])=>!filter||name.includes(filter[0]));return reply(format(/next/.test(q)?rows.slice(0,1):rows),4)}
 case 'results':return reply(faculty?'Choose a student in Results to see their marks.':'Your CGPA is '+gpa+'.\n'+results.map(r=>r.name+' · '+r.total+'/100 · '+r.letter).join('\n'),5)
 case 'events':return reply(format(/holiday|break/.test(q)?[events[4]]:events),7)
 case 'placement':return reply(faculty?'Open Placements to review companies, drives and the recruitment pipeline.':'Open Eligible Drives to check requirements and apply. My Applications shows your current stage for each company.',6)
 case 'faculty':case 'syllabus':return reply(courses.map(([name,f,unit,note])=>name+' · '+(topic==='faculty'?f:unit+(filter||q.includes('notes')?'\n'+note:''))).join('\n\n')||'This subject is outside your teaching assignments.',topic==='faculty'&&!faculty?8:3)
 default:return reply('I can help with your timetable, attendance, exams, grades, syllabus and campus events. Try “Where is my next lecture?”')
 }
}
export default function Assistant({messages,ask,close,reset,go,term,faculty,admin,chair}){
 return <section className="assistant" role="dialog" aria-label="Academic assistant">
 <div className="botHead"><Sparkles/><div><b>ISB&M Assistant</b><small>{chair?'Academic Chairperson':admin?'Admission':(faculty?'Faculty':'Student')+' · Trimester '+term}</small></div>
 <button aria-label="Clear chat" onClick={reset}><RotateCcw/></button><button aria-label="Close assistant" onClick={close}><X/></button></div>
 <div className="transcript" aria-live="polite" ref={el=>{if(el)el.scrollTop=el.scrollHeight}}>
 <div className="bubble">{admin?'How can I help with admissions or placements?':'Hi! What would you like to know about your trimester?'}</div>
 {messages.map(({q,text,page},i)=><React.Fragment key={i}><div className="bubble own">{q}</div><div className="bubble">{text}{page&&<button onClick={()=>{close();go(page)}}>Open {({1:'timetable',2:'attendance',3:'syllabus',4:'examinations',5:'results',6:'placements',7:'events',8:'faculty directory',11:'attendance',15:'admission form',16:'GDPI calendar'})[page]} <ArrowRight/></button>}</div></React.Fragment>)}</div>
 <div className="prompts">{(chair?['Results','Exams','Syllabus','Events']:admin?['GDPI dates','Selected','Faculty','Placements']:['Next lecture','Exams','Attendance','Holidays']).map(x=><button key={x} onClick={()=>ask(x)}>{x}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();const input=e.currentTarget.elements.q;if(input.value.trim())ask(input.value.trim());input.value=''}}><input name="q" autoComplete="off" placeholder={admin?"Ask about admissions…":"Ask about your academics…"} aria-label="Question"/><button aria-label="Send question"><Send/></button></form>
 </section>
}


