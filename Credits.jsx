import React from 'react'
import {GraduationCap,ChevronRight} from 'lucide-react'

export function creditSummary(records,student,term,awards){
 const unique=new Map()
 const earned=[]
 for(let t=1;t<=term;t++){
  const completed=records(t,student).filter(r=>r.published&&r.points>0&&!unique.has(r.name))
  completed.forEach(r=>unique.set(r.name,t))
  const other=awards[[student,t]]||{}
  const extra=Number(other.coursework||0),internship=other.internship?4:0,project=other.project?6:0
  earned.push({term:t,courses:completed.map(r=>r.name),extra,internship,project,total:completed.length*3+extra+internship+project})
 }
 const courseTotal=unique.size*3+earned.reduce((a,b)=>a+b.extra,0)
 const internship=earned.some(t=>t.internship)?4:0
 const project=earned.some(t=>t.project)?6:0
 const total=Math.min(150,courseTotal)+internship+project
 return {earned,total,courseTotal,internship,project,unique}
}

export default function Credits({data,term,open,chair,student,awards,save,records}){
 const {total,earned,courseTotal,internship,project}=data
 const meter=<><div className="creditHeading"><GraduationCap/><b>Programme credits</b><strong>{total} / 160</strong>{open&&<ChevronRight/>}</div>
 <progress aria-label="Programme credits" max={160} value={total}/>
 <div className="creditFoot"><span>Through Trimester {term}</span><span>{160-total} remaining</span></div></>
 if(open)return <button className="credits compact" onClick={open}>{meter}</button>
 const current=awards[[student,term]]||{}
 function update(e){
  e.preventDefault()
  const form=new FormData(e.currentTarget)
  const next={...awards,[[student,term]]:{coursework:Number(form.get('coursework')),internship:form.has('internship'),project:form.has('project')}}
  save(next)
 }
 const other=creditSummary(records,student,6,{...awards,[[student,term]]:{}})
 return <div className="credits">
 {meter}
 <div className="creditParts"><span>Coursework <b>{Math.min(courseTotal,150)} / 150</b></span><span>Summer internship <b>{internship} / 4</b></span><span>Dissertation <b>{project} / 6</b></span></div>
 <details><summary>How credits were earned</summary>
 <p>Each distinct passed course with published marks earns 3 credits in this demo. Sample grades, failed courses and repeat attempts do not add credits. Additional approved coursework, the internship and the dissertation are recorded separately.</p>
 {earned.map(t=><div key={t.term} className="row"><div>Trimester {t.term}<small>{[...t.courses,t.extra&&t.extra+' additional course credits',t.internship&&'Summer internship',t.project&&'Dissertation'].filter(Boolean).join(' · ')||'No credits recorded'}</small></div><b>{t.total} credits</b></div>)}
 {courseTotal>150&&<p>Coursework is capped at 150 credits. Review additional entries for overlap.</p>}
 </details>
 {chair&&<details key={student+'-'+term}><summary>Record additional credits</summary>
 <p>Only enter verified credits not already counted from published marks for Trimester {term}.</p>
 <form className="creditForm" onSubmit={update}>
 <label>Additional coursework <input name="coursework" type="number" required min="0" max={Math.max(0,150-other.courseTotal)} defaultValue={current.coursework||0}/></label>
 {!other.internship&&<label><input type="checkbox" name="internship" defaultChecked={current.internship}/> Summer internship completed (+4)</label>}
 {!other.project&&<label><input type="checkbox" name="project" defaultChecked={current.project}/> Dissertation completed (+6)</label>}
 <button className="primary">Save credits</button>
 </form></details>}
 </div>
}
