'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export function Loader() {
  const ref   = useRef<HTMLDivElement>(null)
  const barRef= useRef<HTMLDivElement>(null)
  const numRef= useRef<HTMLSpanElement>(null)
  const [on,setOn] = useState(true)

  useEffect(()=>{
    if(!ref.current||!barRef.current) return
    document.body.style.overflow='hidden'
    let n=0
    const iv=setInterval(()=>{
      n+=Math.floor(Math.random()*9)+2
      if(n>=100){n=100;clearInterval(iv)}
      if(numRef.current) numRef.current.textContent=n.toString().padStart(2,'0')
    },38)
    const tl=gsap.timeline({onComplete:()=>{setOn(false);document.body.style.overflow=''}})
    tl.to(barRef.current,{scaleX:1,duration:2.3,ease:'power2.inOut'})
      .to('.ld-inner',{opacity:0,y:-24,duration:.5,ease:'power2.in'},'-=.3')
      .to(ref.current,{yPercent:-100,duration:.8,ease:'power4.inOut'})
    return ()=>clearInterval(iv)
  },[])

  if(!on) return null
  return (
    <div ref={ref} className="fixed inset-0 z-[9999] flex items-center justify-center" style={{background:'var(--ink)'}}>
      <div className="ld-inner flex flex-col items-center gap-6">
        {/* Brand mark */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full" style={{border:'1px solid rgba(200,255,0,0.2)'}} />
          <div className="absolute inset-2 rounded-full" style={{border:'1px solid rgba(200,255,0,0.08)'}} />
          <span className="font-head text-2xl volt-text tracking-wider">AB</span>
        </div>
        {/* bar */}
        <div className="w-48 h-px" style={{background:'rgba(255,255,255,0.06)',position:'relative',overflow:'hidden'}}>
          <div ref={barRef} className="loader-bar absolute inset-0 origin-left" style={{transform:'scaleX(0)'}}/>
        </div>
        {/* counter */}
        <div className="flex items-center gap-2" style={{color:'rgba(255,255,255,0.25)'}}>
          <span ref={numRef} className="font-mono text-sm tabular-nums" style={{color:'#c8ff00'}}>00</span>
          <span className="font-mono text-xs">/ 100</span>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[.18em]" style={{color:'rgba(255,255,255,0.18)'}}>
          loading experience
        </p>
      </div>
    </div>
  )
}
