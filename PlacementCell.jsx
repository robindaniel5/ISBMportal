import React,{useCallback,useState} from 'react'
import {createPortal} from 'react-dom'
import PlacementCellDashboard from './PlacementCellDashboard'

export default function PlacementCell({logout}){
 const [root,setRoot]=useState(null)
 const attach=useCallback(el=>{
  if(el)setRoot(el.shadowRoot||el.attachShadow({mode:'open'}))
 },[])
 return <div ref={attach}>{root&&createPortal(<PlacementCellDashboard initialRole="admin" onLogout={logout}/>,root)}</div>
}
