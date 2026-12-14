import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import C from './config.js';
import POSES from './poses.js';
gsap.registerPlugin(ScrollTrigger);
const reduce=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
const calLink=()=>{const d0=C.dateISO.slice(0,10).replace(/-/g,'');const n=new Date(C.dateISO.slice(0,10)+'T00:00:00Z');n.setUTCDate(n.getUTCDate()+1);const d1=n.toISOString().slice(0,10).replace(/-/g,'');
  const e=encodeURIComponent;return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${e('Nikah: '+C.groom+' & '+C.bride)}&dates=${d0}/${d1}&details=${e(C.nikkahTime+' ('+C.timeLabel+'). '+C.receptionLabel+'.')}&location=${e(C.venueName+', '+C.venueAddress)}`};

const HEART="M50 85C10 55 5 30 25 18c12-7 22 0 25 10 3-10 13-17 25-10 20 12 15 37-25 67z";
const Heart=({s=40,r=0,style,fill})=><svg className="doodle" viewBox="0 0 100 100" width={s} style={{transform:`rotate(${r}deg)`,...style}}><path className="draw" d={HEART} fill={fill||'none'} stroke="#a3132b" strokeWidth="3.5" strokeLinejoin="round"/></svg>;
const Rose=({s=90,r=0,style})=><svg className="doodle" viewBox="0 0 100 100" width={s} style={{transform:`rotate(${r}deg)`,...style}}><g fill="none" strokeWidth="2.6" strokeLinecap="round"><path className="draw" stroke="#8c1226" d="M50 52c-8-6-6-16 3-16s14 9 8 17-18 8-23-1-1-22 13-24 26 8 25 22-12 25-27 24"/><path className="draw" stroke="#8c1226" d="M44 30c-4-8 0-14 6-16 6 2 8 8 4 14"/><path className="draw" stroke="#4d6b3a" d="M50 78c-2 8-1 14 2 20"/><path className="draw" stroke="#4d6b3a" d="M52 90c8-6 16-4 20-10-8-2-16 0-20 10zM50 86c-8-6-16-4-20-10 8-2 16 0 20 10z"/></g></svg>;
const Star=({s=30,style})=><svg className="doodle" viewBox="0 0 50 50" width={s} style={style}><path className="draw" d="M25 4l5 15 16 1-13 9 5 16-13-10-13 10 5-16L4 20l16-1z" fill="none" stroke="#b8893a" strokeWidth="2.4" strokeLinejoin="round"/></svg>;
const Torn=({fill,flip})=><svg className="torn" style={flip?{top:'auto',bottom:-1,transform:'scaleY(-1)'}:null} viewBox="0 0 1200 60" preserveAspectRatio="none"><path fill={fill} d="M0 60V28l30 8 40-14 45 12 50-18 60 14 40-10 70 16 55-20 60 12 50-14 70 18 45-12 60 10 55-16 50 14 65-18 45 12 70-10 60 16 50-12 55 10 40-14 55 12V60z"/></svg>;
const Photo=({src,alt,fallback})=>src?<img src={src} alt={alt} loading="lazy" decoding="async"/>:<div className="ph"><Rose s={54}/><span>{fallback||'photo'}</span></div>;
const Under=()=><svg className="under" viewBox="0 0 300 20" preserveAspectRatio="none"><path className="draw" d="M4 12C60 2 110 18 160 9s90-6 136 2" fill="none" stroke="#B91C2C" strokeWidth="3" strokeLinecap="round"/></svg>;
const Dd=({pos,children})=><div className={'dd '+pos} aria-hidden>{children}</div>;
const Env=({s=70})=><svg className="doodle" viewBox="0 0 100 70" width={s}><g fill="none" stroke="#B91C2C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path className="draw" d="M6 12h88v52H6zM6 14l44 28 44-28"/><path className="draw" d="M50 62c-14-8-16-16-9-19 4-2 8 0 9 3 1-3 5-5 9-3 7 3 5 11-9 19z" stroke="#E85D65"/></g></svg>;
const Cupid=({s=90})=><svg className="doodle" viewBox="0 0 120 40" width={s}><g fill="none" stroke="#B91C2C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path className="draw" d="M6 34L100 8M100 8l-14-2M100 8l-8 12M6 34l-2-12M6 34l12 2M14 31l-2-10M22 29l-2-10"/></g></svg>;
const Clock=({s=50})=><svg className="doodle" viewBox="0 0 60 60" width={s}><g fill="none" stroke="#B91C2C" strokeWidth="3" strokeLinecap="round"><circle className="draw" cx="30" cy="30" r="24"/><path className="draw" d="M30 14v17l11 7"/></g></svg>;
const Fig=({p,s})=><div className={'fig '+s} data-plx={6}><img data-reveal style={{'--rel':POSES[p].rel}} src={`/assets/people/${p}.webp`} alt="" loading="lazy" decoding="async"/></div>;
const Page=({l,r,children})=><div className="tri"><Fig p={l} s="l"/><div className="mid">{children}</div><Fig p={r} s="r"/></div>;

function useFX(){useLayoutEffect(()=>{
  const ctx=gsap.context(()=>{
    document.querySelectorAll('.draw').forEach(p=>{
      if(reduce||!p.getTotalLength)return;const L=p.getTotalLength();
      gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});
      gsap.to(p,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:p.closest('svg')||p,start:'top 92%',end:'top 60%',scrub:.6}});
    });
    if(reduce)return;
    gsap.utils.toArray('[data-reveal]').forEach(el=>{const r=+el.dataset.r||0;
      gsap.fromTo(el,{y:70,rotation:r+6,scale:.9,opacity:0,transformPerspective:900,rotationY:el.closest('.fig.r')?18:-18},{y:0,rotation:r,scale:1,opacity:1,rotationY:0,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 96%',end:'top 66%',scrub:.7}})});
    gsap.utils.toArray('[data-plx]').forEach(el=>gsap.fromTo(el,{y:+el.dataset.plx*4},{y:-el.dataset.plx*4,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
    gsap.utils.toArray('[data-unfold]').forEach(el=>{
      gsap.fromTo(el,{rotationX:-40,transformPerspective:1100,transformOrigin:'top center',opacity:.3},{rotationX:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 50%',scrub:.8}});
      gsap.fromTo(el.querySelectorAll('.u'),{opacity:0,y:20},{opacity:1,y:0,stagger:.1,ease:'none',scrollTrigger:{trigger:el,start:'top 75%',end:'top 20%',scrub:.8}})});
    gsap.utils.toArray('[data-write]').forEach(el=>gsap.fromTo(el,{clipPath:'inset(-10% 100% -10% 0)'},{clipPath:'inset(-10% 0% -10% 0)',ease:'none',scrollTrigger:{trigger:el,start:'top 90%',end:'top 60%',scrub:.6}}));
    gsap.to('.hero-bg',{yPercent:10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  });
  const t=setTimeout(()=>ScrollTrigger.refresh(),900);
  return()=>{ctx.revert();clearTimeout(t)};
},[])}

const COLS=[['#8b0000','#c4162f'],['#a3132b','#e85d65'],['#b3162f','#f08a90'],['#7a0c1c','#b3162f']];
function Petals({on}){
  const ref=useRef();
  useEffect(()=>{ if(!on||reduce)return;
    const cv=ref.current,ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let W,H;
    const rs=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
    const small=innerWidth<700,N=small?9:15,R=0;
    const mk=(i,init)=>{const z=.45+Math.random()*.85;return{rose:i<R,z,x:Math.random()*W,y:init?-Math.random()*H*.8:-60-Math.random()*H*.6,vy:.4+Math.random()*.4,ph:Math.random()*6.28,sw:18+Math.random()*34,rot:Math.random()*6.28,vr:(Math.random()-.5)*.025,fl:Math.random()*6.28,fs:.015+Math.random()*.03,s:(3.5+Math.random()*4)*z,col:COLS[i%COLS.length]}};
    const ps=Array.from({length:N},(_,i)=>mk(i,true));
    let lastY=scrollY,boost=0,last=performance.now(),t0=last,raf;
    const onS=()=>{const d=scrollY-lastY;lastY=scrollY;boost=Math.max(-30,Math.min(30,boost+d*.1))};addEventListener('scroll',onS,{passive:true});
    const petal=(p)=>{const s=p.s,g=ctx.createLinearGradient(0,-s,0,s);g.addColorStop(0,p.col[1]);g.addColorStop(1,p.col[0]);ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(0,-s);ctx.bezierCurveTo(s*.95,-s*.6,s*.75,s*.7,0,s);ctx.bezierCurveTo(-s*.75,s*.7,-s*.95,-s*.6,0,-s);ctx.fill();
      ctx.strokeStyle='rgba(60,0,10,.18)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(0,-s*.8);ctx.lineTo(0,s*.8);ctx.stroke()};
    const rose=(p)=>{const s=p.s,g=ctx.createRadialGradient(0,0,s*.1,0,0,s);g.addColorStop(0,'#e85d65');g.addColorStop(1,'#8b0000');ctx.fillStyle=g;ctx.strokeStyle='rgba(60,0,10,.5)';ctx.lineWidth=1;
      for(let k=0;k<5;k++){ctx.save();ctx.rotate(k*1.2566);ctx.beginPath();ctx.ellipse(0,-s*.45,s*.52,s*.62,0,0,6.283);ctx.fill();ctx.stroke();ctx.restore()}
      ctx.beginPath();for(let a=0;a<12;a+=.25){const r=s*.1+a*s*.045;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.strokeStyle='rgba(255,200,200,.55)';ctx.stroke()};
    const loop=(t)=>{const dt=Math.min(3,(t-last)/16.7);last=t;boost*=Math.pow(.93,dt);
      ctx.clearRect(0,0,W,H);ctx.globalAlpha=Math.min(1,(t-t0)/2500);
      for(let i=0;i<ps.length;i++){const p=ps[i];p.ph+=.012*dt*p.z;p.fl+=p.fs*dt;p.rot+=p.vr*dt;
        p.y+=(p.vy*p.z*1.5+boost*p.z*.6)*dt;
        if(p.y>H+60||p.y<-H*1.2){ps[i]=mk(i,false);ps[i].y=-40;continue}
        const x=p.x+Math.sin(p.ph)*p.sw+boost*p.z*2;
        ctx.save();ctx.globalAlpha*=.6+.4*p.z;ctx.translate(x,p.y);ctx.rotate(p.rot);
        ctx.scale(p.rose?.8+.2*Math.cos(p.fl):1,p.rose?1:Math.max(.25,Math.abs(Math.cos(p.fl))));
        p.rose?rose(p):petal(p);ctx.restore()}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);removeEventListener('scroll',onS)};
  },[on]);
  return on&&!reduce?<canvas ref={ref} className="petal-cv" aria-hidden/>:null}

function Hero({onEnter,onBloom,onStart}){
  const root=useRef(),[phase,setPhase]=useState('idle'),vid=useRef();
  const go=()=>{ if(phase!=='idle')return; setPhase('enter'); onStart&&onStart();
    const tl=gsap.timeline({onComplete:()=>{setPhase('done');onEnter();}});
    tl.to('.hero-ui',{opacity:0,y:-24,duration:1,ease:'power2.inOut',pointerEvents:'none'})
      .to('.vignette',{opacity:.3,duration:4},0)
      .fromTo('.hero-bg',{filter:'brightness(.78) saturate(.9) sepia(0)'},{filter:'brightness(1.12) saturate(1.15) sepia(.18)',duration:4,ease:'power1.inOut'},0);
    let at=1.6;
    if(C.entranceVideo){tl.to('.hero-video',{opacity:1,duration:.6},.6).add(()=>vid.current&&vid.current.play(),.7).to({},{duration:(vid.current&&vid.current.duration)||8});at='>';}
    tl.set('.std',{opacity:1},at)
      .fromTo('.std',{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',duration:2,ease:'power2.inOut'},at)
      .fromTo('.std img',{scale:1.16,rotationX:14,y:40,filter:'blur(10px)',transformPerspective:1100},{scale:1,rotationX:0,y:0,filter:'blur(0px)',duration:2.6,ease:'power3.out'},typeof at==='number'?at+.3:'<0.3')
      .add(()=>onBloom&&onBloom(),typeof at==='number'?at+.9:'>-1')
      .fromTo('.hero-hint',{opacity:0,y:10},{opacity:1,y:0,duration:1},'>-0.4');
    if(reduce)tl.progress(1);
  };
  return <section className="hero" ref={root}>
    <div className="hero-bg"><img className="stage" src={C.stage} alt="" fetchpriority="high"/>
      {C.entranceVideo&&<video ref={vid} className="hero-video" muted playsInline preload="auto" poster={C.stage}><source src={C.entranceVideoWebm} type="video/webm"/><source src={C.entranceVideo} type="video/mp4"/></video>}</div>
    <div className="vignette"/>
    <div className="hero-ui">
      <p className="bismi">{C.opening}</p>
      <h1><span>{C.groom}</span><i>&amp;</i><span>{C.bride}</span></h1>
      <button className="ml-btn" onClick={go}><span>മംഗലത്തിന് പോയാലോ?</span></button>
    </div>
    <div className="std" style={{opacity:0}}><img src="/assets/save-the-date.webp" alt="Save the date: Irshad and Rouzana, 08.01.2027" decoding="async"/></div>
    <div className={'hero-hint '+(phase!=='idle'?'on':'')} style={{opacity:0}}><b>ഇനി താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ...</b><svg viewBox="0 0 40 50" width="30"><path d="M20 4v36M8 28l12 14 12-14" fill="none" stroke="#f6e7c1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
  </section>}

const Head=({ml,en})=><div className="head"><h2 data-write>{ml}</h2><Under/><small>{en}</small></div>;

const Invite=()=><section className="sec paper"><Torn fill="#f5ead3"/>
  <Dd pos="t-r"><Env/></Dd><Dd pos="b-l"><Rose s={60} r={20}/></Dd>
  <Page l="g1" r="b1"><p className="ml u0">{C.opening}</p>
    <div className="fam" data-unfold>
      <div className="side"><p className="u big">{C.groomParents}</p><p className="u sm">{C.groomHome}</p>
        <p className="u italic">{C.invitationMessage}</p><h3 className="u gname">{C.groom}</h3><p className="u sm">({C.groomNote})</p></div>
      <p className="u amp">&amp;</p>
      <div className="side"><p className="u big">{C.brideParentsNames}</p>{C.brideHome&&<p className="u sm">{C.brideHome}</p>}
        <p className="u italic">{C.brideInvitationMessage}</p><h3 className="u gname">{C.bride}</h3><p className="u sm">(D/O {C.brideParentsNames})</p></div>
    </div>
    <p className="italic sm tc">Best wishes: {C.bestWishes}</p>
  </Page></section>;

const Nikkah=()=><section className="sec lined"><Torn fill="#efe3c6"/>
  <Dd pos="t-l"><Clock s={46}/></Dd><Dd pos="t-r"><Rose s={60} r={12}/></Dd><Dd pos="b-r"><Clock s={38}/></Dd>
  <Page l="g2" r="b7"><div className="nikkah tc">
    <h2 className="nk" data-write>നിക്കാഹ്</h2>
    <div className="timewrap"><span className="time" data-write>{C.nikkahTime}</span>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none"><path className="draw" d="M14 62C6 22 110 6 200 8s190 14 188 54-100 52-188 50S22 100 14 62z" fill="none" stroke="#a3132b" strokeWidth="3.5" strokeLinecap="round"/></svg></div>
    <p className="nk-d">{C.dateLabel}</p><p className="nk-d">{C.venueName}</p><p className="sm">{C.timeLabel}</p>
    <a className="btn cal-btn" href={calLink()} target="_blank" rel="noreferrer"><span className="cal-ml">മറക്കാതിരിക്കാൻ</span><small>Add to Google Calendar</small></a></div>
  </Page></section>;

function Count(){
  const [t,setT]=useState({d:0,h:0,m:0,s:0});
  useEffect(()=>{const f=()=>{let x=Math.max(0,new Date(C.dateISO)-Date.now())/1000;setT({d:Math.floor(x/86400),h:Math.floor(x%86400/3600),m:Math.floor(x%3600/60),s:Math.floor(x%60)})};f();const i=setInterval(f,1000);return()=>clearInterval(i)},[]);
  return <div className="count">{[['d','days'],['h','hours'],['m','minutes'],['s','seconds']].map(([k,l])=><div key={k}><b>{String(t[k]).padStart(2,'0')}</b><span>{l}</span></div>)}
    <svg viewBox="0 0 600 120" preserveAspectRatio="none"><path className="draw" d="M20 60C10 20 150 6 300 8s280 14 282 52-130 52-282 52S30 100 20 60z" fill="none" stroke="#a3132b" strokeWidth="3" strokeLinecap="round"/></svg></div>}

function SaveDate(){
  const d=new Date(C.dateISO),first=new Date(d.getFullYear(),d.getMonth(),1).getDay(),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  const cells=[...Array(first).fill(null),...Array.from({length:n},(_,i)=>i+1)];
  return <section className="sec burg"><Torn fill="#6b0f1f"/>
    <Dd pos="t-r"><Cupid s={90}/></Dd><Dd pos="b-l"><Heart s={36} r={-10}/></Dd>
    <Page l="b3" r="g3"><Head ml="തീയതി ഓർത്തുവെക്കൂ" en="save the date"/>
      <div className="cal" data-reveal><h4>{d.toLocaleString('en',{month:'long',year:'numeric'})}</h4>
        <div className="grid">{'SMTWTFS'.split('').map((x,i)=><em key={i}>{x}</em>)}
          {cells.map((c,i)=><span key={i} className={c===d.getDate()?'on':''}>{c}{c===d.getDate()&&<svg viewBox="0 0 80 80"><path className="draw" d="M40 6C16 4 4 26 8 46s26 30 44 24 26-30 18-48S52 4 30 10" fill="none" stroke="#a3132b" strokeWidth="4" strokeLinecap="round"/></svg>}</span>)}</div>
        </div>
      <Count/>
    </Page></section>}

function Venue(){
  const link=C.mapsLink||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.venueName+' '+C.venueAddress);
  return <section className="sec paper"><Torn fill="#f5ead3"/>
    <Dd pos="t-l"><Rose s={60} r={-15}/></Dd>
    <Page l="b6" r="g5"><Head ml="എവിടെ?" en="where"/>
      <div className="venue">
        <svg viewBox="0 0 400 420" className="route">
          <path d="M50 390C50 310 300 330 220 240S50 190 130 120 300 100 300 60" fill="none" stroke="#E85D65" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round"/>
          <path className="draw" d="M50 390C50 310 300 330 220 240S50 190 130 120 300 100 300 60" fill="none" stroke="#B91C2C" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="50" cy="390" r="8" fill="#B91C2C"/>
          <path className="draw" d="M300 62c-24-24-24-48 0-48s24 24 0 48z" fill="none" stroke="#B91C2C" strokeWidth="4"/>
          <path className="draw" d="M322 110h50V80l-25-18-25 18zM338 110V94h18v16" fill="none" stroke="#8B0000" strokeWidth="3" strokeLinejoin="round"/>
        </svg>
        <div className="venue-info"><h3>{C.venueName}</h3><p>{C.dateLabel}</p><p>{C.timeLabel}</p><p>{C.venueAddress}</p>
          <a className="btn" href={link} target="_blank" rel="noreferrer">Get directions</a></div>
      </div>
    </Page></section>}

function Final(){
  const petals=Array.from({length:12},(_,i)=>i);
  const wa=C.whatsapp&&`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.rsvpMessage)}`;
  return <section className="sec burg final"><Torn fill="#6b0f1f"/>
    <div className="petals" aria-hidden>{petals.map(i=><span key={i} style={{left:(i*8+3)%100+'%',animationDelay:(i*.9)%8+'s',animationDuration:8+i%5+'s'}}/>)}</div>
    <Dd pos="t-l"><Env s={64}/></Dd><Dd pos="t-r"><Heart s={36} r={12}/></Dd>
    <Page l="g4" r="b4"><div className="tc">
      <h2 className="ml-final" data-write>നിങ്ങളുടെ സാന്നിധ്യമാണ് ഞങ്ങളുടെ സന്തോഷം.</h2><Under/>
      <p className="names">{C.groom} <i>&amp;</i> {C.bride}</p>
      {wa&&<a className="btn" href={wa} target="_blank" rel="noreferrer">RSVP on WhatsApp</a>}
      <p className="sign" data-write>with love, {C.groom.split(' ')[0]} &amp; {C.bride.split(' ')[0]}</p>
    </div></Page>
  </section>}

export default function App(){
  const [bloom,setBloom]=useState(false),[entered,setEntered]=useState(false),[started,setStarted]=useState(false),[playing,setPlaying]=useState(false),au=useRef(),stage=useRef('idle'),resume=useRef(false);
  const M=C.music||{};
  useEffect(()=>{ if(reduce)return;lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);
    const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);lenis.stop();
    return()=>{gsap.ticker.remove(tick);lenis.destroy()}},[]);
  useEffect(()=>{document.body.style.overflow=entered?'':'hidden';if(entered&&lenis)lenis.start();ScrollTrigger.refresh()},[entered]);
  useFX();
  // One <audio> element is reused for both tracks: once the tap has unlocked it, mobile browsers let us swap tracks without another tap.
  const startMusic=()=>{const a=au.current;if(!a||stage.current!=='idle'||!(M.intro||M.loop))return;
    stage.current=M.intro?'intro':'loop';a.loop=!M.intro;a.src=M.intro||M.loop;
    const p=a.play();p&&p.catch(()=>{});setStarted(true);
    if(M.intro&&M.loop)fetch(M.loop).catch(()=>{}); /* warm the cache so the loop starts right after the intro */};
  const onEnded=()=>{const a=au.current;if(a&&stage.current==='intro'&&M.loop){stage.current='loop';a.src=M.loop;a.loop=true;const p=a.play();p&&p.catch(()=>{})}};
  const toggle=()=>{const a=au.current;if(!a)return;if(a.paused){const p=a.play();p&&p.catch(()=>{})}else{resume.current=false;a.pause()}};
  useEffect(()=>{const f=()=>{const a=au.current;if(!a||!started)return;
      if(document.hidden){if(!a.paused){resume.current=true;a.pause()}}else if(resume.current){resume.current=false;const p=a.play();p&&p.catch(()=>{})}};
    document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f)},[started]);
  return <>
    <Hero onEnter={()=>setEntered(true)} onBloom={()=>setBloom(true)} onStart={startMusic}/>
    <main><Petals on={bloom}/><Invite/><SaveDate/><Nikkah/><Venue/><Final/></main>
    {(M.intro||M.loop)&&<><audio ref={au} preload="auto" playsInline onEnded={onEnded} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>{started&&<button className="mute" onClick={toggle} aria-label={playing?'Pause music':'Play music'}>{playing?'♪ on':'♪ off'}</button>}</>}
  </>}
