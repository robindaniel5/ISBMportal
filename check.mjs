import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=process.env.PORTAL_URL?null:await preview({preview:{host:'127.0.0.1',port:4175}})
const b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
try{
const p=await b.newPage()
p.setDefaultTimeout(4500)
p.on('pageerror',e=>console.log(e.message))
await p.goto(process.env.PORTAL_URL||'http://127.0.0.1:4175')
const click=x=>p.getByRole('button',{name:x,exact:true}).first().click()
async function login(role){
 await click(role)
 assert.equal(await p.locator('.login input').count(),2)
 if(role==='Faculty'){
   await p.getByLabel('Faculty ID').fill('any id')
   await p.getByLabel('Password').fill('any text')
 }
 await click('Login')
 await click('Placements')
 const placement=p.locator('.placementTabs')
 const tabs=role==='Student'?['Drives','Applications','Overview']:['Drives','Students','Pipeline','Overview']
 for(const label of tabs)await placement.getByText(label,{exact:true}).click()
 assert.equal(await p.getByRole('button',{name:'Post Drive'}).count(),role==='Admission'?1:0)
 await p.setViewportSize({width:375,height:812})
 await p.getByRole('button',{name:'Drives',exact:true}).click()
 if(role==='Student'){
   const applied=p.getByRole('button',{name:'Applied',exact:true})
   const count=await applied.count()
   await p.getByRole('button',{name:'Apply Now'}).first().click()
   await applied.nth(count).waitFor()
 }
 console.log(role,await p.evaluate(()=>document.body.scrollWidth))
 await click('Home')
 await p.setViewportSize({width:1366,height:900})
}
await click('Academic Chairperson')
await click('Login')
await click('Manage Faculty')
await p.getByPlaceholder('Faculty name').fill('Test Lecturer')
await click('Add faculty')
await p.getByLabel('Financial Accounting',{exact:true}).selectOption('Test Lecturer')
await click('Results')
await click('Certify placement eligibility')
await click('Sign out')
await login('Admission')
await p.getByText('Admission portal',{exact:true}).first().waitFor()
assert.equal(await p.locator('aside').evaluate(el=>getComputedStyle(el).width),'242px')
for(const tab of ['Applications','Admission Form','GDPI Calendar','Selected List','Dashboard']){
 await p.locator('aside').getByText(tab,{exact:true}).click()
 await p.locator('header').getByText(tab,{exact:true}).waitFor()
}
await click('Sign out')
await login('Faculty')
await click('Students')
await p.getByText('Section B · 3 students').waitFor()
await click('Upload Marks')
const csv=async line=>p.getByLabel('Upload marks CSV').setInputFiles({name:'test.csv',mimeType:'text/csv',buffer:Buffer.from('studentId,internal,endTerm\n'+line)})
await csv('PGDM26-042,65,76')
await p.getByText(/outside Section/).waitFor()
await csv('PGDM26-044,70,80')
await p.getByText('73/100 · A').waitFor()
await click('Publish marks')
await click('Results')
await p.getByLabel('Student results').selectOption('3')
await p.getByText(/Published · Internal 70%/).waitFor()
await click('Dashboard')
async function mobile(){
 assert(await p.locator('aside').isVisible())
 assert(!await p.locator('.phoneTabs').isVisible())
 await p.setViewportSize({width:375,height:812})
 const tab=name=>p.locator('.phoneTabs').getByText(name,{exact:true}).click()
 await tab('Assistant')
 await click('Next lecture')
 console.log(await p.locator('.bubble').last().innerText())
 await click('Open timetable')
 await tab('More')
 await p.locator('aside').getByText('Results').click()
 await tab('Attendance')
 await tab('Home')
 assert(await p.evaluate(()=>document.body.scrollWidth===375))
 await p.setViewportSize({width:1366,height:900})
}
await mobile()
await click('Timetable')
console.log(await p.locator('article').innerText())
await click('AI Attendance')
await p.context().grantPermissions(['camera'])
await click('Allow camera')
await p.getByText('Camera ready').waitFor()
await click('Stop camera')
await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('Denied','NotAllowedError')}})
await click('Allow camera')
await p.getByText(/Camera access denied/).waitFor();console.log('Denied state verified')
await p.getByRole('checkbox').first().check()
await click('Save attendance (1 present)')
await click('Sign out')
await login('Student')
await mobile();await click('Attendance')
assert.equal(await p.getByText('AI Attendance').count(),0)
console.log(await p.locator('article').innerText())
}finally{await b.close();server?.httpServer.close()}










