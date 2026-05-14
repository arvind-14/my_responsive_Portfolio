'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const cats = [
  {
    label:'Languages',icon:'{ }',color:'#c8ff00',
    skills:['JavaScript (ES6+)','TypeScript','PHP','Python','SQL','C / C++'],
  },
  {
    label:'Backend & APIs',icon:'⚙️',color:'#3b82f6',
    skills:['Node.js','Express.js','PHP REST APIs','GraphQL','WebSockets','Socket.IO','MQTT','REST API Design'],
  },
  {
    label:'Frontend & Mobile',icon:'📱',color:'#2dd4bf',
    skills:['React.js','React Native','Next.js','Redux','Angular','Capacitor','Ionic','Tailwind CSS','HTML5 / CSS3'],
  },
  {
    label:'Databases',icon:'🗄️',color:'#f59e0b',
    skills:['MongoDB','PostgreSQL','MySQL','Redis','SQL Server'],
  },
  {
    label:'Cloud & DevOps',icon:'☁️',color:'#e879f9',
    skills:['AWS (EC2/S3/SNS/Lambda)','GCP','Nginx','Docker','CI/CD','Xcode','Android Studio'],
  },
  {
    label:'AI & Integrations',icon:'🤖',color:'#fb7185',
    skills:['OpenAI / GenAI APIs','LLM / RAG Pipelines','Custom GPT','Salesforce CRM','WhatsApp Business API','Firebase','Strapi'],
  },
]

const marquee1 = ['Node.js','React.js','React Native','Next.js','TypeScript','PHP','WebSocket','MQTT','MongoDB','PostgreSQL','Redis','Docker','AWS','GCP','Nginx','GraphQL','Socket.IO','Firebase']
const marquee2 = ['Express.js','Angular','Capacitor','Redux','Tailwind CSS','Strapi','Xcode','Android Studio','JWT','OAuth','RAG','LLM','CI/CD','MySQL','SQL Server','OpenAI']

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.sk-badge',{opacity:0,y:16},{opacity:1,y:0,duration:.8,scrollTrigger:{trigger:'.sk-badge',start:'top 88%'}})
      gsap.fromTo('.sk-head',{opacity:0,y:46},{opacity:1,y:0,duration:.95,ease:'power3.out',stagger:.09,scrollTrigger:{trigger:'.sk-head',start:'top 88%'}})
      gsap.fromTo('.sk-cat',{opacity:0,y:40,scale:.97},{opacity:1,y:0,scale:1,duration:.85,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'.sk-cat',start:'top 90%'}})

      // Marquees
      const m1=document.querySelector('.mq-1-inner')
      const m2=document.querySelector('.mq-2-inner')
      if(m1) gsap.to(m1,{x:'-50%',duration:28,ease:'none',repeat:-1})
      if(m2) gsap.to(m2,{x:'0%',duration:32,ease:'none',repeat:-1,from:{x:'-50%'}})

      // Scroll-linked marquee speed
      ScrollTrigger.create({
        trigger:'.sk-marquees',start:'top bottom',end:'bottom top',scrub:true,
        onUpdate:(self)=>{
          if(m1) gsap.to(m1,{timeScale:1+self.progress*2,overwrite:'auto'})
        }
      })
    },ref)
    return ()=>ctx.revert()
  },[])

  return (
    <section ref={ref} id="skills" className="relative py-28 md:py-36" style={{zIndex:1}}>
      <div className="absolute right-0 top-1/2 w-80 h-80 rounded-full opacity-[0.05] blur-[90px] pointer-events-none" style={{background:'#2dd4bf'}}/>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="sk-badge mb-6" style={{opacity:0}}><span className="tag">Technical Stack</span></div>
        <div className="mb-14">
          {['What I build','things with.'].map((l,i)=>(
            <h2 key={i} className={`sk-head font-head text-[clamp(2.8rem,6vw,5rem)] leading-[.95] tracking-wide block ${i===1?'volt-text':''}`}
              style={{opacity:0,color:i!==1?'var(--bright)':undefined}}>{l}</h2>
          ))}
        </div>

        {/* Skill categories grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {cats.map(c=>(
            <div key={c.label} className="sk-cat glass glass-hover rounded-2xl p-5 group" style={{opacity:0}}
              onMouseEnter={e=>gsap.to(e.currentTarget,{y:-4,duration:.22})}
              onMouseLeave={e=>gsap.to(e.currentTarget,{y:0,duration:.22})}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                  style={{background:`${c.color}12`,border:`1px solid ${c.color}28`}}>
                  {c.icon}
                </div>
                <span className="font-body font-bold text-sm" style={{color:'rgba(255,255,255,0.75)'}}>{c.label}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.skills.map(s=>(
                  <span key={s} className="font-mono text-[10px] px-2 py-1 rounded-lg transition-all duration-200"
                    style={{background:`${c.color}09`,border:`1px solid ${c.color}20`,color:`${c.color}cc`}}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling marquees */}
        <div className="sk-marquees sk-cat space-y-3 overflow-hidden" style={{opacity:0}}>
          {/* Mask edges */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{background:'linear-gradient(to right,var(--ink),transparent)'}}/>
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{background:'linear-gradient(to left,var(--ink),transparent)'}}/>
            <div className="overflow-hidden">
              <div className="mq-1-inner flex gap-3 w-max">
                {[...marquee1,...marquee1].map((t,i)=>(
                  <span key={i} className="flex items-center gap-1.5 px-3 py-2 rounded-xl shrink-0 font-mono text-[10px]"
                    style={{background:'rgba(200,255,0,0.06)',border:'1px solid rgba(200,255,0,0.14)',color:'rgba(200,255,0,0.65)'}}>
                    <span className="w-1 h-1 rounded-full" style={{background:'#c8ff00'}}/>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{background:'linear-gradient(to right,var(--ink),transparent)'}}/>
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{background:'linear-gradient(to left,var(--ink),transparent)'}}/>
            <div className="overflow-hidden">
              <div className="mq-2-inner flex gap-3 w-max" style={{transform:'translateX(-50%)'}}>
                {[...marquee2,...marquee2].map((t,i)=>(
                  <span key={i} className="flex items-center gap-1.5 px-3 py-2 rounded-xl shrink-0 font-mono text-[10px]"
                    style={{background:'rgba(59,130,246,0.06)',border:'1px solid rgba(59,130,246,0.14)',color:'rgba(96,165,250,0.65)'}}>
                    <span className="w-1 h-1 rounded-full" style={{background:'#3b82f6'}}/>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
