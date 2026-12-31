import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4175}})
const b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream']})
try{
const p=await b.newPage()
p.setDefaultTimeout(4500)
p.on('pageerror',e=>console.log(e.message))
await p.goto('http://127.0.0.1:4175')
const click=x=>p.getByRole('button',{name:x,exact:true}).first().click()
async function login(role){
 await click(role)
 assert.equal(await p.locator('.login input').count(),2)
 if(role==='Faculty'){
   await p.getByLabel('Faculty ID').fill('any id')
   await p.getByLabel('Password').fill('any text')
 }
 await click('Login')
}
await login('Faculty')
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
}finally{await b.close();server.httpServer.close()}




