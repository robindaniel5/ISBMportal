import React,{useState} from 'react'
import {ChevronDown,Trophy,Mic,GraduationCap,BriefcaseBusiness,ChartColumn,Radio,HeartPulse,ShieldCheck} from 'lucide-react'
export const regions={
 North:'Delhi, Lucknow, Varanasi, Chandigarh, Ludhiana, Jaipur, Prayagraj, Kanpur',
 East:'Kolkata, Bhubaneswar, Jamshedpur, Ranchi, Rourkela, Patna, Guwahati',
 West:'Pune, Ahmedabad, Surat, Bhopal, Indore, Mumbai, Nagpur, Raipur',
 South:'Bangalore, Chennai, Coimbatore, Cochin, Trivandrum, Hyderabad'
}
export const centres=Object.values(regions).flatMap(list=>list.split(', ')).sort()
export const exams2027=['CAT','XAT','GMAT','CMAT']
const seats=[
 ['Marketing',120,'✓',60,30,60],['Finance',120,'—',60,30,30],['Human Resource',60,'—',60,30,30],
 ['Logistics & Supply Chain',60,'—','✓','✓','✓'],['Media Management','—',120,'✓','—','✓'],['Business Analytics','✓','—','✓','✓','✓']
]
const sites=['Nande · Business','Nande · Media','Kolkata','Bangalore','Mulshi']
const dates=['At admission','1 June 2027','10 October 2027','10 May 2028','10 September 2028']
const money=n=>'₹'+n.toLocaleString('en-IN')
const topics=[
 ['Admission','Eligibility and application',63,[
 'A bachelor’s degree in any discipline is accepted. Final-year applicants must complete all degree requirements by 30 September 2027.',
 'AICTE programmes require 50% in graduation and a CAT, XAT, GMAT or CMAT score.',
 'Submit the online application and non-refundable application fee through ISB&M. Check the website, email and SMS for the GDPI shortlist. The admissions jury issues the official decision.'
 ],[['Entrance score','25%'],['Academic record','25%'],['Group discussion and personal interview','40%'],['Work experience','10%']]],
 ['GDPI','GDPI centres',64,['The prospectus lists 29 interview cities. Check your invitation for the confirmed date and venue.'],Object.entries(regions)],
 ['Admission','Session dates and seats',65,['Pune Nande and Mulshi start on 14 June 2027, Bangalore on 22 June and Kolkata on 24 June.'],'seats'],
 ['Admission','Scholarships and financial support',63,[
 'All three scholarships require a first-trimester CGPA of at least 5. Each award is paid in two equal annual instalments. The criteria below are cumulative. Graduation scores may use an equivalent CGPA.',
 'Need-based support is also available. Contact Admissions for details.'
 ],[['₹2 lakh · Top 10','CAT or XAT 80th percentile · 80% each in Classes 10 and 12 · 75% graduation'],['₹1 lakh · Top 20','CAT or XAT 70th percentile · 80% each in Classes 10 and 12 · 70% graduation'],['₹50,000 · Top 20','CAT or XAT 70th percentile · 85% in Class 10 · 80% in Class 12 · 70% graduation']]],
 ['Admission','Course fees and instalments',64,['Course fees exclude hostel and living costs. Select a programme to see its five instalments.'],'fees'],
 ['Admission','Additional expenses, hostel and cancellation',65,[
 'With the second instalment, the prospectus lists a refundable ₹10,000 caution deposit, a placement fee of ₹20,000 per year and ₹10,000 for alumni life membership. It lists 18% GST on placement and alumni fees.',
 'Apply separately for accommodation. Hostel options are available on and off campus.',
 'For cancellation by the last orientation class day, excluding the outbound trip, the prospectus lists a ₹1,000 deduction plus applicable tax. It states that fees are non-refundable after orientation. Confirm current terms with Admissions before payment or cancellation.'
 ]],
 ['Academics','PGDM · 160 credits',39,[
 'Choose two specialisations. Business Analytics is available only as a second specialisation. Each credit represents 10 contact hours, or eight 75-minute sessions.',
 'Courses carry one, two or three credits. Up to two faculty-approved audit courses may be recorded as pass/fail without affecting CGPA.'
 ],[['Common core',75],['First specialisation',30],['Second specialisation',30],['Other electives',15],['Summer internship',4],['Dissertation',6]]],
 ['Academics','Assessment and learning',40,['The end-term exam accounts for 30%. The remaining 70% comes from continuous assessment. The 70/20/10 learning approach combines practical work, interaction and formal instruction. Project groups usually have four members.'],[['End-term exam','30%'],['End-module exam','10%'],['Corporate workshop','20%'],['Module quizzes','15%'],['Module projects','20%'],['Module assignments','5%']]],
 ['Academics','Foundation, internship and dissertation',41,[
 'Start with Excel, business, accounting and finance, data analytics and IT for managers. The programme also includes 60–90 hours of workshops per trimester.',
 'After Trimester 3, the Placement Cell coordinates a summer internship with a faculty guide and an industry mentor. Duration varies by campus and programme.',
 'Begin the dissertation in Trimester 4. Choose a research question with your guide, submit a proposal and report your methods, data and findings.'
 ]],
 ['Academics','Specialisation choices',42,['The 2027 course lists appear on PDF pages 42–44. Electives depend on prerequisites, availability and minimum class sizes.'],[
 ['Marketing','Finance, HR, Media, Logistics & Supply Chain or Business Analytics'],
 ['Finance','Marketing, HR, Logistics & Supply Chain or Business Analytics'],
 ['Human Resources','Marketing, Finance, Logistics & Supply Chain or Business Analytics'],
 ['Logistics & Supply Chain','Marketing, Finance, HR or Business Analytics'],
 ['Media','Marketing']]],
 ['Academics','Media Management · 2027 course plan',35,['This prospectus describes a separate intake. It does not change the 2026–28 syllabus or existing results.'],[
 ['Trimester 1','Film production, graphics, photography and a project in AI technology for media'],
 ['Trimester 2','Public relations, advanced photography and advanced graphics'],
 ['Trimester 3','Quantitative and qualitative techniques, film, media writing, media planning, account planning and digital marketing'],
 ['Trimester 4','Social media, advanced film and video editing, AV production and advertising, account planning and product brand management'],
 ['Trimester 5','Genre-based filmmaking, Adobe After Effects, film appreciation, sound design, communication management, crisis communication, co-branding and influencer marketing'],
 ['Trimester 6','Media law and ethics, final film or creative project and a six-credit dissertation']]],
 ['Careers','Placement and internship benchmarks',17,['These are historical figures published by ISB&M. They are separate from the portal’s sample drives. Stipends cover the stated internship period.'],[
 ['Final placement · 2024–26','Highest CTC ₹20.56 LPA · Average ₹11.4 LPA · Median ₹9.7 LPA'],
 ['Summer internship · 2026–28','8–10 weeks · Highest stipend ₹3,30,000 · Average ₹60,000'],
 ['Recruiter examples','HP, Deloitte, Bosch, Hindustan Unilever, Bajaj Finserv, Wipro and Walmart']]],
 ['Campus','Events and conferences',60,['These are recurring campus activities. See Calendar & Events for scheduled dates.'],[['Culture and sports','Forza, Crescendo and Runbhoomi'],['Industry conferences','HR Share, Chain Act and Financial Roulette'],['Academic milestones','Orientation and convocation']]],
 ['Campus','Student teams and clubs',61,['The Student Council coordinates campus activities. See PDF pages 61–62 for team profiles.'],[['Careers and industry','Campus Recruitment, Alumni Cell, HR Club, Marketing Club, Executive Education Cell and SCOPE'],['Business and data','Metrics and Data, E-Cell, TOFI and Grey Cell'],['Media and community','COMET, Digital Marketing Cell, Digital Moments Cell, CSR and Lifestyle Development'],['Wellbeing','Sports Club and Fitness Club']]],
 ['Admission','Admissions contacts',70,[],[['Pune Nande','admissions@isbm.ac.in · 7757029571'],['Pune Mulshi','admissionsmulshi@isbm.ac.in · 020 35012000 / 2001'],['Kolkata','admissions.kolkata@isbm.ac.in · 9804666596 / 7605007815'],['Bangalore','admissions.b@isbm.ac.in · 8197978383 / 8197978484']]],
 ['Support','Student support and conduct',65,['Bring complaints or grievances to the President or Director. Ragging is prohibited. The prospectus requires disciplinary action and police reporting for reported cases.']]
]
function Schedule({fees}){
 const [site,select]=useState(0)
 const amount=site===0?312500:237500
 return <><select aria-label="Programme and campus" value={site} onChange={e=>select(Number(e.target.value))}>{sites.map((s,i)=><option key={s} value={i}>{s}</option>)}</select>
 <Rows rows={fees?[...dates.map((d,i)=>[d,money(i?amount:110000)]),['Course total',money(110000+4*amount)]]:seats.map(r=>[r[0],r[site+1]])}/>
 {!fees&&<small>✓ indicates an option without a separate seat count. A dash indicates a blank entry in the prospectus.</small>}</>
}
function Rows({rows}){
 return <dl>{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

const campusIcons={60:[Trophy,Mic,GraduationCap],61:[BriefcaseBusiness,ChartColumn,Radio,HeartPulse],65:[ShieldCheck]}

export default function ProgrammeInfo({area}){
 if(area==='Campus'||area==='Support')return topics.filter(([group])=>group===area).map(([,title,page,paragraphs,rows])=>
  <section className="campusGroup" key={title}>
   <div className="campusHeading"><h2>{title}</h2>
    <small className="sourceRef">Source: 2027 prospectus · PDF page {page}</small>
   </div>
   {rows&&paragraphs.map(p=><p key={p}>{p}</p>)}
   <div className="campusTiles">
    {(rows||[['Grievances and safety',paragraphs.join(' ')]]).map(([label,description],i)=>{
     const Icon=campusIcons[page][i]
     return <div key={label} className="campusTile">
      <div><span><Icon size={20} aria-hidden="true"/></span><h3>{label}</h3></div>
      <p>{description}</p>
     </div>
    })}
   </div>
  </section>)
 return <div className="inlineInfo">
 {topics.filter(([group])=>group===area).map(([,title,page,paragraphs,rows])=><details key={title}>
 <summary>{title}{['Academics','Admission','GDPI'].includes(area)?' · 2027':''}<ChevronDown size={16}/></summary>
 {paragraphs.map(p=><p key={p}>{p}</p>)}
 {Array.isArray(rows)?<Rows rows={rows}/>:rows&&<Schedule fees={rows==='fees'}/>}
 <small className="sourceRef">Source: 2027 prospectus · PDF page {page}</small>
 </details>)}
 </div>
}
