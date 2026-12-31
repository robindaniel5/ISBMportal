import ProgrammeInfo from './ProgrammeInfo'
import React,{useState} from 'react'
import {BookOpen,BriefcaseBusiness,ChevronDown,GraduationCap,Search} from 'lucide-react'

const foundation=[
 ['Trimester 1 · Full-credit courses',[
 'Introduction to Mass Communication','Introduction to Visual Communication','Audio/Video Concept and Creation','Writing for Media','Fundamentals of New Age Media','Introduction to Digital Marketing','Marketing Management and Brand Communication','Quantitative Techniques']],
 ['Trimester 2 · Project-based courses',[
 'Photography','Graphics','Video Production and Editing','AI and Technology in Media']],
 ['Trimester 3 · Media and business',[
 'Advertising Management','Media Planning and Buying','Media Research and Report-writing','Social Media & Content Management','Consumer Behaviour','Introduction to Business and Media Analytics','Media Sales and CRM','Financial Management']]
]
const specialisations=[
 ['TV & OTT Production & Broadcast',['Scriptwriting for New Media','Production Techniques','Audio Production','Editing and After-effects','Project Management']],
 ['Advertising and Media Planning',['Media Planning','Account Planning','Client Servicing','Campaigns and Events']],
 ['Public Relations and Corporate Communication',['Crisis Communication','Corporate Social Responsibility','Corporate Image-Building','PR Campaign Planning']],
 ['Social Media Marketing and Management',['Social Media Scope and Variety','Social Media Optimization','Social Media Content Creation','Social Media Campaigns']],
 ['Digital Marketing',['Brand and Product Management','Brand Personality and Image','Co-branding & Rebranding','Brand Positioning & Communication','SEO & SEM']],
 ['Influencer Skill & Marketing',['Reputation and Image-Building','Public Self-Presentation Skills','Communication and Articulation Skills','Presentation and Public Speaking','General Awareness and Specialised Knowledge']],
 ['Compulsory for all specialisations',['Media Ethics','Entrepreneurship']]
]
const topics=[
 ['Core courses and electives','Most core courses run in Year 1, with some in Year 2. Students practise planning, decision-making and execution through marketing, finance, data analytics and media research. Practical work includes photography, video production and brand communication. Choose 20 electives across the specialisation baskets to suit your career goals.'],
 ['Internships','The Placement Cell arranges both internships. The winter internship runs for 4–6 weeks in Trimester 2 and introduces workplace practices and processes. The summer internship runs for 8–10 weeks and is scheduled by the end of Trimester 3.'],
 ['Dissertation and project','Work with an assigned faculty mentor to research a business or media question. Topics may include film theory and production, branding, communication management or public relations campaigns. Submit a full report on your research.'],
 ['Teaching methods','Classes use case studies, experiments, individual assignments and group projects. Students develop ideas, create media content and apply production techniques in practical projects.'],
 ['Evaluation and feedback','Students receive continuous feedback on quizzes, assignments, live projects and case analyses. Assessment also includes a comprehensive viva and an end-term exam.'],
 ['Workshops and counselling','Students complete 60–90 hours of workshops in media and business skills, personal development and company-specific recruitment preparation. Counselling is available for students who need additional support.']
]
export default function Syllabus({term,view,change,children}){
 const [query,setQuery]=useState('')
 const q=query.trim().toLowerCase()
 const yearTwo=term>3
 const selected=yearTwo?specialisations:[foundation[term-1]]
 const groups=(q?[...foundation,...specialisations]:selected).map(([name,list])=>[name,list.filter(x=>(name+' '+x).toLowerCase().includes(q))]).filter(([,list])=>list.length)
 return <div className="syllabus">
   <div className="syllabusTabs">{[['media','Media & Communication',GraduationCap],['notes','Subjects & exam notes',BookOpen]].map(([key,label,Icon])=><button key={key} aria-pressed={view===key} onClick={()=>change(key)}><Icon/>{label}</button>)}</div>
   {view==='notes'?children:<>
    <section className="programme">
     <h2>PGDM in Media & Communication</h2>
     <p>Dual specialisation · 2 years · 6 trimesters</p>
     <div>{[['20','core courses'],['20','electives required'],['2','internships'],['60–90','workshop hours']].map(([n,title])=><span key={title}><b>{n}</b>{title}</span>)}</div>
    </section>
    <label className="courseSearch"><Search/><input type="search" aria-label="Search all media courses" placeholder="Search courses across both years" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <h2>{q?'Search results':yearTwo?'Year 2 · Specialised courses':'Year 1 · Base courses'}</h2>
    {!q&&yearTwo&&<p>Trimesters 4–6 share these course baskets. Combine courses to suit your career interests. Media Ethics and Entrepreneurship are compulsory.</p>}
    {!q&&(term===2||term===3)&&<div className="internship"><BriefcaseBusiness/><div><b>{term===2?'Winter internship · 4–6 weeks':'Summer internship · 8–10 weeks'}</b><small>{term===2?'Learn how teams work and practise industry processes alongside project-based courses.':'The Placement Cell schedules this internship by the end of Trimester 3.'}</small></div></div>}
    {!groups.length&&<p>No courses match your search. Try another title or specialisation.</p>}
    <div className={groups.length===1?'courseList single':'courseList'}>{groups.map(([name,list])=><section key={name}><h3>{name}</h3><ol>{list.map(x=><li key={x}>{x}</li>)}</ol></section>)}</div>
    <h2>Programme guide</h2>
    {topics.map(([title,text])=><details key={title}><summary>{title}<ChevronDown/></summary><p>{text}</p></details>)}
   </>}
   <ProgrammeInfo area="Academics"/>
 </div>
}
