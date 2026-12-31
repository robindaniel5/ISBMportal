import React from 'react'
import {Download} from 'lucide-react'

export default function Csv({name,rows,label='Download CSV'}){
 function download(){
  const cell=value=>{
   const text=String(value??'')
   return '"'+(/^\s*[=+@-]/.test(text)?"'":'')+text.replaceAll('"','""')+'"'
  }
  const fields=Object.keys(rows[0])
  const csv=[fields,...rows.map(row=>fields.map(k=>row[k]))].map(line=>line.map(cell).join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
  a.download=name+'.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return <button type="button" disabled={!rows.length} onClick={download} style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:13,fontWeight:600,color:'#00685e',padding:'10px 0',opacity:rows.length?1:.5}}><Download size={16}/>{label}</button>
}
