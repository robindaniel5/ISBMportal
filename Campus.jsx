import React from 'react'
const repeat=(n,f)=>Array.from({length:n},(_,i)=><g key={i}>{f(i)}</g>)
function wing(x,y,n,s){
 return <g transform={`translate(${x} ${y}) skewY(${s})`} fill="#e1f6ef">
 <rect width={n*29} height="175"/><rect x="-4" y="-5" width={n*29+8} height="6"/>
 {repeat(4,j=><g transform={'translate(0 '+(10+j*32)+')'}>
 {repeat(n,i=><g transform={'translate('+(5+i*29)+' 0)'}><rect width="19" height="22" fill="#94d6c7"/><path d="M6 0v22m7 0v22M0 6h19"/></g>)}
 <rect y="22" height="4" width={n*29}/></g>)}</g>
}
export default function Campus(){return <svg className="campus" viewBox="0 0 600 200" fill="none" stroke="#318f82" strokeWidth="1.15" strokeLinejoin="round">
<defs><g id="tree"><path fill="#a3decb" d="M0 0Q-24 6 -21 -15Q-30 -28 -15 -36Q-17 -54 -6 -55Q4 -78 12 -53Q23 -46 18 -31Q36 -8 15 -2Z"/><path d="M1 20V-48M1 -14l12 -15M1 -25l-11 -13M1 -4l-12 -13"/></g></defs>
<circle cx="401" cy="99" r="73" fill="#ffda89" stroke="none"/>
<path fill="#bfeadd" stroke="none" d="M0 200Q90 105 138 125T260 99T450 121Q540 54 600 92V200"/>
{repeat(15,i=><use href="#tree" transform={`translate(${113+i*36} ${168+Math.sin(i)*18}) scale(.85)`} opacity=".6"/>)}
{wing(135,115,6,-10)}{wing(407,80,6,10)}{wing(275,62,4,-14)}{wing(391,33,2,21)}
<g transform="translate(292 87) skewY(-14)" fill="#e5f8f2"><rect width="89" height="140"/><rect x="10" y="30" width="69" height="97" fill="#79c4b7"/>{repeat(5,i=><rect x={6+i*18} y="29" width="6" height="105"/>)}<rect x="-5" y="24" width="99" height="6"/><text x="14" y="19" fontSize="17" fontWeight="800" fill="#00766c" stroke="none">ISB&amp;M</text></g>
{[94,140,222,260,453,503,552,589].map((x,i)=><use key={x} href="#tree" transform={`translate(${x} 186) scale(${i%2?1.05:.68})`}/>)}
<path d="M36 200q12 -22 34 -9q25 -22 42 -6q28 -28 54 2q26 -10 28 4q42 -24 92 9M383 200q28 -28 58 -9q22 -19 44 0q24 -24 44 -4q42 -34 71 -6v19" fill="#80c9af"/>
<path d="M138 73q10 -1 14 6q3 -9 13 -10m10 -21q8 0 11 5q4 -7 10 -7m23 25q6 0 9 4q3 -6 9 -6M480 48q9 -1 13 5q4 -8 11 -8" strokeWidth="2"/>
</svg>}
