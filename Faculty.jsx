import React,{useState} from 'react'

const departments={
 'Marketing & Strategy':[
 ['Dr. Shubham Saxena','PhD, NET, MMS','Digital marketing, generative AI and marketing analytics'],
 ['Dr. Kanchan Pantvaidya','B.Pharmacy, MBA, PhD','Marketing research and SME consulting'],
 ['Prof. Abhishek Sinha','BE, NIT Rourkela · PGDM, SCMHRD','Digital technologies for small businesses'],
 ['Prof. Paresh Vishal','MBA, XLRI · BE, BIT Mesra','Sales, supply chain and digital transformation'],
 ['Prof. Kartikeya Ashok','PhD candidate, IIT Roorkee','Retail marketing and sustainable mobility']],
 'Human Resources & General Management':[
 ['Dr. Pramod Kumar','PhD, IIT Mumbai','President · Organisational behaviour'],
 ['Dr. Subramaniam Jayaraman','AMIE · PGDBM, IIM Calcutta','Human resources, organisational behaviour and psychometric testing'],
 ['Dr. Manoj Ghadge','PhD, TISS Mumbai','Human resource management and behavioural training'],
 ['Dr. Arun Joshi','PhD','Chairperson, Campus Placements and International Relations · HR analytics'],
 ['Dr. Pavithra Ganesh','PhD, IIT Kharagpur','Employee engagement and organisational innovation'],
 ['Dr. Raju Dhar','MBA, MLL&LW, MA Psychology, PhD scholar','Human resources and organisational behaviour']],
 'Finance & Economics':[
 ['Dr. Manoj Sharma','PhD, PGDBM, MCom','Capital markets and fintech'],
 ['Prof. S. B. Subramaniam','BCom, FCA','Financial restructuring, funding and fintech'],
 ['Prof. Arpita Roy','MPhil, Jadavpur · MSc, Calcutta','Econometrics and environmental economics'],
 ['Dr. Madan B. Survase','PhD, MPhil, MA','Financial inclusion, ESG and economic growth'],
 ['Dr. Sweta Siddharth','PhD, MBA, UGC-NET, BE','Finance'],
 ['Prof. Mulagaleti Sasi','PhD, MBA, IIT Madras · MTech, IIT Kharagpur','Wealth management'],
 ['Dr. Pankaj Kumar Swain','PhD, MBA','Corporate credit and trade finance'],
 ['Prof. Sheo Rama','PhD scholar, IIM Bodh Gaya','Environmental economics and energy'],
 ['Dr. Pranjali Unkule','PhD, MA Economics','Economics, leadership and project management']],
 'Operations, Supply Chain & Business Analytics':[
 ['Dr. Saroja Asthana','PhD, IIT Kharagpur · MS','Operations and supply chain management'],
 ['Prof. Navin Verma','MTech, IIT Kanpur · CPIM, CSCP, LSSBB','LSCM programme head · Quality and supply chain'],
 ['Dr. Arnab Chakraborty','PhD, IIT Kharagpur','Academic Chairperson · LSCM, analytics and human-centric AI'],
 ['Prof. Siddharth Joshi','EEPGM, IIM Kolkata · BE Mechanical','Supply chain strategy and algorithms'],
 ['Prof. Subinoy Banerjee','PhD, MBA, IIT Kharagpur · BE Electrical','Business analytics, cyber risk and ERP'],
 ['Dr. Nitin S. Tupe','PhD, MBA Materials Management, MBA IT, BE','Procurement and logistics'],
 ['Dr. Arshad Ahmed','PhD, IIT Kharagpur · MBA IT, BE CSE','Machine learning and AI in finance']],
 Media:[
 ['Prof. Mandar Deshpande','MA Journalism & Mass Communication','Photography, graphic design and editing'],
 ['Dr. Rajeswari Saha','PhD, TISS · MPhil, Delhi University','Communication, ethnography and visual research'],
 ['Prof. Sagar C. Palkar','MBA Brand & Advertising, BA Economics','New media and graphic design'],
 ['Prof. Sanyog B. Ingale','PhD scholar, SIU · UGC-NET, MJMC, BTech','Digital media and AI']]
}
export const facultyNames=Object.values(departments).flat().map(([name])=>name)

export function Directory({staff,subjects,remove}){
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState('')
 const groups={...departments,'Added faculty':staff.filter(n=>!facultyNames.includes(n)).map(n=>[n])}
 const rows=Object.entries(groups).flatMap(([area,list])=>list.map(([name,degree,focus])=>({
   area,name,degree,focus,classes:subjects.filter(s=>s[1]===name).map(s=>s[0]).join(' · ')
 }))).filter(r=>(!filter||(filter==='assigned'?r.classes:r.area===filter))&&Object.values(r).join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return <div className="directory">
 <p>Core faculty from the 2026–27 placement brochure, pages 24–28. Default teaching assignments are illustrative.</p>
 <div className="directoryTools">
 <input type="search" placeholder="Search faculty, subject or expertise" aria-label="Search faculty" value={query} onChange={e=>setQuery(e.target.value)}/>
 <select aria-label="Faculty filter" value={filter} onChange={e=>setFilter(e.target.value)}>
 <option value="">All departments</option><option value="assigned">Teaching this trimester</option>
 {Object.keys(groups).filter(k=>groups[k].length).map(k=><option key={k}>{k}</option>)}</select></div>
 <small aria-live="polite">{rows.length} faculty members</small>
 {Object.keys(groups).map(area=>{
 const people=rows.filter(r=>r.area===area)
 return people.length>0&&<div key={area}><h3>{area}</h3>{people.map(({name,degree,focus,classes})=><div key={name} className="row"><div>
 <b>{name}</b>{degree&&<small>{degree}</small>}{focus&&<small>{focus}</small>}{classes&&<strong>{classes}</strong>}</div>
 {remove&&!facultyNames.includes(name)&&remove(name)}</div>)}</div>
 })}
 </div>
}
