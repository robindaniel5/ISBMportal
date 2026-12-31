import React,{useRef,useState,useEffect} from 'react'
let model
async function detect(input){
 if(!model){
 const {Human}=await import('@vladmandic/human')
 model=new Human({modelBasePath:'/models/',backend:'webgl',filter:{enabled:false},face:{enabled:true,detector:{maxDetected:25,rotation:true},mesh:{enabled:true},iris:{enabled:false},description:{enabled:true},emotion:{enabled:false}},body:{enabled:false},hand:{enabled:false},object:{enabled:false},gesture:{enabled:false}})
 }
 const result=await model.detect(input)
 if(result.error)throw Error(String(result.error))
 return result.face.map(f=>f.embedding).filter(Boolean)
}
export default function Attendance({people,save,existing}){
 const [faces,set]=useState(()=>JSON.parse(sessionStorage.faces||'{}')), [who,choose]=useState(''),[marked,mark]=useState(existing||[]),[msg,say]=useState(''),[busy,lock]=useState(false)
 const [ready,R]=useState(false),[pending,W]=useState(false)
 const vid=useRef(),stream=useRef()
 function stop(){R(false);stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;if(vid.current)vid.current.srcObject=null}
 useEffect(()=>stop,[])
 async function camera(){
 stop()
 if(!window.isSecureContext)return say('Camera access requires HTTPS or localhost.')
 if(!navigator.mediaDevices?.getUserMedia||document.permissionsPolicy?.allowsFeature('camera')===false||document.featurePolicy?.allowsFeature('camera')===false)return say('This browser blocks camera access. Open this address directly in Edge or Chrome.')
 W(true);say('Waiting for camera access. Choose Allow if prompted.')
 try{
 const s=await navigator.mediaDevices.getUserMedia({video:true,audio:false})
 stream.current=s
 if(!vid.current)return stop()
 vid.current.srcObject=s
 await vid.current.play()
 s.getVideoTracks()[0].onended=()=>{stop();say('Camera disconnected. Try again.')}
 R(true);say('Camera ready')
 }catch(e){
 stop()
 say(({NotAllowedError:'Camera access denied. In the site controls beside the address, set Camera to Allow or reset permissions. Check Windows camera privacy settings. If using the in-app browser, open this URL in Edge or Chrome.',NotFoundError:'No camera detected. Connect a camera and retry.',NotReadableError:'Camera is busy or unavailable. Close other camera apps and retry.',AbortError:'Camera startup was interrupted. Please retry.'})[e.name]||'Camera could not start. '+e.message)
 }finally{W(false)}
 }
 async function scan(file){
 lock(true);say('Analysing locally…')
 try{
 const input=file?await createImageBitmap(file):vid.current
 if(!input.width&&!input.videoWidth)throw Error('Start the camera first.')
 const found=await detect(input)
 if(!found.length)throw Error('No clear faces detected. Try a brighter photo.')
 if(who){
 if(found.length!==1)throw Error('Use a solo photo for registration.')
 const next={...faces,[who]:found[0]};sessionStorage.faces=JSON.stringify(next);set(next);say(who+' registered for this tab.');choose('')
 }else{
 const hits=new Set()
 for(const f of found){
 const scores=Object.entries(faces).filter(([name])=>people.includes(name)).map(([name,v])=>[name,model.match.similarity(v,f)]).sort((a,b)=>b[1]-a[1])
 if(scores[0]?.[1]>=.65&&scores[0][1]-(scores[1]?.[1]||0)>.05)hits.add(scores[0][0])
 }
 mark(old=>[...new Set([...old,...hits])]);say(hits.size+' students matched from '+found.length+' faces. Verify before saving.')
 }
 }catch(e){say(e.message)}finally{lock(false);stop()}
 }
 return <><p>Register each consenting student with a solo photo, then scan the class. Face templates stay in this tab until cleared or closed. You can also mark manually.</p>
 <fieldset disabled={busy}><select value={who} onChange={e=>choose(e.target.value)}><option value="">Scan class photo</option>{people.map(n=><option key={n} value={n}>Register {n}</option>)}</select>
 <div className="cameraBox"><video hidden={!ready} autoPlay muted playsInline ref={vid}/></div>
 <button className="primary" disabled={pending} onClick={ready?()=>{stop();say('Camera stopped')}:camera}>{ready?'Stop camera':pending?'Requesting access…':'Allow camera'}</button><button disabled={!ready} onClick={()=>scan()}>Capture</button><input disabled={pending} aria-label="Upload photo" type="file" accept="image/*" onChange={e=>{if(e.target.files[0])scan(e.target.files[0]);e.target.value=''}}/>
 <button onClick={()=>{sessionStorage.removeItem('faces');set({});say('Templates cleared')}}>Clear templates</button>
 <p role="status">{msg}</p>
 {people.map(n=><label className="row" key={n}><input type="checkbox" checked={marked.includes(n)} onChange={()=>mark(marked.includes(n)?marked.filter(x=>x!==n):[...marked,n])}/>{n} {faces[n]?' · Registered':''}</label>)}
 <button className="primary" onClick={()=>{save(marked);say('Attendance saved locally.')}}>Save attendance ({marked.length} present)</button></fieldset></>
}
