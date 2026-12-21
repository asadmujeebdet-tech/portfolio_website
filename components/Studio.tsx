"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function Motion() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 30px" });
    document.querySelectorAll(".section, .jobs > li, .skill-row, .proof li, .volunteer").forEach(e => observer.observe(e));
    return () => observer.disconnect();
  }, []);
  return <div className="progress" aria-hidden="true" />;
}

export function Portrait() {
  return (
    <div className="portrait">
      <Image
        src="/images/asad.webp"
        alt="Asad Mujeeb"
        width={900}
        height={1200}
        priority
        sizes="(max-width: 720px) 70vw, (max-width: 1100px) 36vw, 435px"
      />
    </div>
  );
}

function MotionControl() {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume motion" : "Pause motion";
  return (
    <button
      className="pause"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        document.documentElement.classList.toggle("paused", !paused);
        setPaused(!paused);
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M3 1L15 8L3 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"}/>
      </svg>
    </button>
  );
}

const labels = ["One View","Revenue tracking","Localization","Cloud messaging"];
const descriptions = [
  "I connected Google Ads, GA4, AdMob and Firebase Analytics. Python and n8n handle collection, scheduled reports and alerts across accounts.",
  "I built an n8n workflow that traces AdMob deductions to the affected ad units so the team can investigate individual adjustments.",
  "Store specialists used to translate listings and check each field by hand. My tool automates localization and keeps the copy within each store’s character limits.",
  "I built a tool that takes a JSON configuration and lets the team broadcast or schedule one Firebase notification across the app portfolio."
];

function Artwork({index}:{index:number}) {
  return <svg className="art" viewBox="0 0 460 320" aria-hidden="true">
    {index === 0 && <>
      {["Ads","GA4","AdMob","Firebase"].map((name,i)=>
        <g key={name}>
          <text x="20" y={58+i*70}>{name}</text>
          <path d={`M112 ${52+i*70} C200 ${52+i*70} 175 160 275 160`} stroke="currentColor" strokeWidth="2" fill="none" />
          <path className="trace" d={`M112 ${52+i*70} C200 ${52+i*70} 175 160 275 160`} stroke="#ffe352" strokeWidth="6" fill="none" />
        </g>)}
      <circle cx="340" cy="160" r="87" fill="#ffe352" />
      {[40,70,54,98].map((v,i)=><rect key={i} className="bar" x={295+i*24} y={211-v} width="16" height={v} style={{animationDelay:i*.14+"s"}}/>)}
    </>}
    {index === 1 && <>
      {Array.from({length:11},(_,i)=><rect key={i} x={32+37*i} y={65+i%3*14} height={175-i%3*14} width="24" fill={i===6?"#ff653c":"currentColor"} className="bar" style={{animationDelay:i*.06+"s"}}/>)}
      <g className="lens"><circle cx="266" cy="169" r="67" stroke="#141420" strokeWidth="10" fill="white" fillOpacity=".23"/><path d="M315 218l54 54" stroke="#141420" strokeWidth="16"/></g>
    </>}
    {index===2 && ["Hello","Hola","Bonjour"].map((word,i)=>
      <g key={i} transform={`translate(${36+i*48} ${34+i*83}) rotate(${i*5-6} 145 45)`}>
        <rect width="290" height="90" rx="8" fill={["#ffe352","#faf7ef","#181820"][i]}/>
        <text className="word" x="24" y="59" style={{fill:i===2?"white":"#181820"}}>{word}</text>
      </g>)}
    {index===3 && <>
      {[55,95,135].map((r,i)=><circle key={r} className="broadcast" style={{animationDelay:i*.4+"s"}} cx="230" cy="160" r={r} stroke="currentColor" strokeWidth="3" fill="none"/>)}
      <path d="M166 120h128v81h-84l-34 24v-24h-10Z" fill="#191a22"/>
      {[200,230,260].map(x=><circle key={x} cx={x} cy="161" r="6" fill="white"/>)}
    </>}
  </svg>;
}

type Project = {title:string;result:string;tools:string[]};
export function Work({items}:{items:Project[]}) {
  const [index,setIndex]=useState(0);
  const start=useRef([0,0]);
  const move=(step:number)=>setIndex(i=>(i+step+items.length)%items.length);
  const item=items[index];
  return <>
    <div className="selector" role="group" aria-label="Select a project">
      {items.map((project,i)=><button key={project.title} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}><small>0{i+1}</small>{labels[i]}</button>)}
    </div>
    <div className="showcase" onTouchStart={e=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{
      const dx=e.changedTouches[0].clientX-start.current[0];
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.current[1])*1.5) move(dx<0?1:-1);
    }}>
      <div className={`poster poster-${index}`}><Artwork key={index} index={index}/></div>
      <div className="story">
        <div className="pager">
          <span>0{index+1} / 0{items.length}</span>
          <MotionControl />
          <button type="button" aria-label="Previous project" onClick={()=>move(-1)}>←</button>
          <button type="button" aria-label="Next project" onClick={()=>move(1)}>→</button>
        </div>
        <div aria-live="polite" aria-atomic="true"><article key={index}>
          <h3>{item.title}</h3><p>{descriptions[index]}</p>
          <strong>{item.result}</strong>
          <p className="toolkit">{item.tools.join("  /  ")}</p>
        </article></div>
      </div>
    </div>
  </>;
}
