import {useState,useEffect,useRef,useMemo} from 'react'
import {SITE,DISHES,TABS,COMBOS,STRIPS,COCKTAILS,OFFERS,MOODS,MENU,BOOK} from './data'
const R=n=>SITE.currency+n.toLocaleString('en-IN')
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const f2m=s=>+s.slice(0,2)*60+ +s.slice(3)
function useMobile(){const q='(max-width:760px)';const[m,s]=useState(()=>matchMedia(q).matches);useEffect(()=>{const l=matchMedia(q),h=()=>s(l.matches);l.addEventListener('change',h);return()=>l.removeEventListener('change',h)},[]);return m}
// small image first, big one swaps in after decode
function Img({src,alt='',className,eager}){const sm=src.replace(/(\.\w+)$/,'-sm$1');const[s,setS]=useState(sm);const[bad,setBad]=useState(false)
 useEffect(()=>{const i=new Image();i.src=src;i.decode().then(()=>setS(src)).catch(()=>{})},[src])
 return bad?null:<img className={className} src={s} alt={alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>s!==src?setS(src):setBad(true)}/>}
function Vid({src,poster,className}){const r=useRef();useEffect(()=>{const o=new IntersectionObserver(([e])=>e.isIntersecting?r.current.play().catch(()=>{}):r.current.pause());o.observe(r.current);return()=>o.disconnect()},[]);return <video ref={r} className={className} src={src} poster={poster} muted loop playsInline preload="none"/>}
function useOpen(){return useMemo(()=>{const d=new Date(),h=SITE.hours[d.getDay()];if(!h)return{open:false,text:'Closed today'};const m=d.getHours()*60+d.getMinutes();return f2m(h[0])<=m&&m<f2m(h[1])?{open:true,text:`Open now · until ${h[1]}`}:{open:false,text:`Opens today ${h[0]}`}},[])}

function Hero(){const mob=useMobile(),open=useOpen(),BASE=mob?0:-90
 const[rot,setRot]=useState(BASE),[show,setShow]=useState(false),[drag,setDrag]=useState(null)
 const idx=((Math.round((BASE-rot)/45))%8+8)%8,D=DISHES[idx]
 const snap=r=>Math.round((r-BASE)/45)*45+BASE
 const go=d=>{setShow(false);setRot(r=>snap(r)-d*45)}
 return <section className="hero" id="top">
  <div className="pill"><i className={open.open?'on':''}/>{open.text}</div>
  <div className={'table'+(drag?' drag':'')} style={{'--rot':rot+'deg'}}
   onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setDrag({x:e.clientX,r:rot})}}
   onPointerMove={e=>drag&&setRot(drag.r+(e.clientX-drag.x)*.3)}
   onPointerUp={()=>{if(drag){setRot(snap(rot));setDrag(null);setShow(false)}}}>
   <div className="cloth"/>
   {DISHES.map((d,i)=><div key={d.id} className={'hd'+(i===idx?' act':'')} style={{'--a':i*45+'deg'}}>
     <Img src={d.img} alt={d.n} eager={i<2}/>
     {show&&i===idx&&['🌶️','✴️','🧄','🍋','🌶️','🧄','✴️','🍋'].map((e,k)=><span key={k} className="fly" style={{'--x':Math.cos(k*.785)*70+'%','--y':Math.sin(k*.785)*70+'%'}}>{e}</span>)}
   </div>)}
  </div>
  <div className="hero-txt"><p className="eyebrow">{SITE.tag}</p><h1>{D.n}</h1><p className="lead">{show?D.d:''}</p><p className="price">{R(D.price)}</p>
   <button className="btn" onClick={()=>setShow(s=>!s)}>View the dish</button></div>
  <div className="arrows"><button aria-label="Previous" onClick={()=>go(-1)}>←</button><button aria-label="Next" onClick={()=>go(1)}>→</button></div>
 </section>}

function SetTable({cart,setCart}){const[tab,setTab]=useState('start');const total=DISHES.reduce((s,d)=>s+d.price*(cart[d.id]||0),0)
 const add=(id,v)=>setCart(c=>{const n=(c[id]||0)+v,x={...c};n>0?x[id]=n:delete x[id];return x})
 return <section className="set"><h2>Set your own table</h2><div className="set-in">
  <div className="stable"><div className="cloth"/>{DISHES.map((d,i)=>cart[d.id]&&<div key={d.id+cart[d.id]} className="sd" style={{'--a':i*45+'deg'}}><Img src={d.img} alt=""/>{cart[d.id]>1&&<b>×{cart[d.id]}</b>}</div>)}</div>
  <div className="slist"><div className="tabs">{TABS.map(([k,l])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{l}</button>)}</div>
   {DISHES.filter(d=>d.cat===tab).map(d=><div className="row" key={d.id}><div><h4>{d.n}</h4><small>{d.d}</small></div><span>{R(d.price)}</span><button aria-label={'Add '+d.n} onClick={()=>add(d.id,1)}>+</button></div>)}
   <aside className="ticket"><h4>Your table</h4>{DISHES.filter(d=>cart[d.id]).map(d=><p key={d.id}>{cart[d.id]}× {d.n}<span>{R(d.price*cart[d.id])}</span></p>)}
    <p className="tot">Total<span>{R(total)}</span></p>
    <button className="btn" disabled={!total} onClick={()=>document.getElementById('book').scrollIntoView({behavior:'smooth'})}>Order with my booking</button></aside></div></div></section>}

function Kitchen(){return <section className="kitchen"><Vid className="bgv" src="/video/wok.mp4" poster="/img/wok-poster.jpg"/><div className="ov"/>
 <div className="k-in"><h2>Slow coffee, fresh bakes, honest ingredients</h2><a className="btn" href="#menu">See the menu</a></div>
 <div className="combos">{COMBOS.map(c=><article key={c.n}><div className="ph"><Img src={c.img} alt={c.n}/><em>{c.tag}</em></div><h4>{c.n}</h4><p>★ {c.rate}</p><p><s>{R(c.old)}</s> <b>{R(c.price)}</b> <i>Save {R(c.old-c.price)}</i></p></article>)}</div></section>}

function Dining(){const mob=useMobile();const[a,setA]=useState(0)
 return <section className="dining"><h2>Inside Le Velo</h2><div className="strips">{STRIPS.map((s,i)=>
  <div key={s.n} className={'strip'+(a===i?' open':'')} style={{background:s.c}} onClick={()=>setA(i)} onMouseEnter={()=>!mob&&setA(i)}><Img src={s.img} alt={s.n}/><span>{s.n}</span></div>)}</div></section>}

function Cocktails(){const ref=useRef(),track=useRef(),bar=useRef(),[n,setN]=useState(1)
 const[w,setW]=useState(0),[del,setDel]=useState(false),words=['Freshly','Lovingly']
 const[wi,setWi]=useState(0)
 useEffect(()=>{const full=words[wi],t=setTimeout(()=>{if(!del){w<full.length?setW(w+1):setTimeout(()=>setDel(true),900)}else{w>0?setW(w-1):(setDel(false),setWi((wi+1)%2))}},del?60:110);return()=>clearTimeout(t)},[w,del,wi])
 useEffect(()=>{let last=0;const f=()=>{const r=ref.current.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight)),max=track.current.scrollWidth-innerWidth+40
  track.current.style.transform=`translate3d(${-p*max}px,0,0)`;track.current.style.setProperty('--sk',clamp((p-last)*-300,-6,6)+'deg');last=p;bar.current.style.width=p*100+'%';setN(Math.round(p*7)+1)}
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <section className="cocktails" id="bar" ref={ref}><div className="pin"><h2 className="big"><span>{words[wi].slice(0,w)}<u/></span><span>Slowly</span><span className="hi">BREWED.</span></h2>
  <div className="track" ref={track}>{COCKTAILS.map((c,i)=><article key={c.n}><b>{String(i+1).padStart(2,'0')}</b><div className="ph"><Img src={c.img} alt={c.n}/></div><h3>{c.n}</h3></article>)}</div>
  <div className="ribbon"><div>{[...COCKTAILS,...COCKTAILS].map((c,i)=><span key={i}>{c.n} ✦ </span>)}</div></div>
  <div className="prog"><span>{String(n).padStart(2,'0')} / 08</span><i><em ref={bar}/></i></div></div></section>}

function Offers(){const[i,setI]=useState(0),o=OFFERS[i],m=OFFERS.length
 return <section className="offers"><div className="card"><div><p className="eyebrow">Offers</p><h2>{o.t}</h2><p>{o.s}</p><a className="btn" href="#book">Book now</a>
  <div className="ctl"><button aria-label="Previous" onClick={()=>setI((i+m-1)%m)}>←</button><button aria-label="Next" onClick={()=>setI((i+1)%m)}>→</button>{OFFERS.map((_,k)=><i key={k} className={k===i?'on':''} onClick={()=>setI(k)}/>)}</div></div>
  <div className="ph"><Img key={i} src={o.img} alt={o.t}/></div></div></section>}

function Book(){const ref=useRef(),[p,setP]=useState(0),n=MENU.length
 useEffect(()=>{const f=()=>{const r=ref.current.getBoundingClientRect();setP(Math.round(clamp(-r.top/(r.height-innerHeight))*1000)/1000)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 const s=p*n,cv=clamp(s),t=Math.max(0,s-1),i=Math.min(n-1,Math.floor(t)),f=i>=n-1?0:t-Math.floor(t),turning=cv>=1&&f>0
 const L=({c})=><div className="pg l"><Img src={c.img} alt=""/><h3>{c.t}</h3></div>
 const Rp=({c})=><div className="pg r"><h3 className="mob">{c.t}</h3><ul>{c.items.map(([a,cn,v,pr])=><li key={a}><i className={v?'v':'nv'}/><span>{a} <small>{cn}</small></span><u/><b>{R(pr)}</b></li>)}</ul></div>
 const go=k=>{const r=ref.current;scrollTo({top:r.offsetTop+((1+k)/n)*(r.offsetHeight-innerHeight),behavior:'smooth'})}
 return <section id="menu" className="bookS" ref={ref} style={{height:`${(n+1)*70+100}vh`}}><div className="pin"><h2>The Menu <small>– Open the book</small></h2>
  <div className="bk" style={{'--sh':cv<1?cv:1}}>
   {cv>.5&&<L c={MENU[i]}/>}
   <Rp c={MENU[turning?i+1:i]}/>
   {turning&&<div className="leaf" style={{transform:`rotateY(${-180*f}deg)`,boxShadow:`0 0 ${40*Math.sin(f*Math.PI)}px rgba(0,0,0,${.45*Math.sin(f*Math.PI)})`}}><div className="front"><Rp c={MENU[i]}/></div><div className="back"><L c={MENU[i+1]}/></div></div>}
   {cv<1&&<div className="leaf cover" style={{transform:`rotateY(${-180*cv}deg)`}}><div className="front leather"><b>Le Velo</b><small>Café</small></div><div className="back"><div className="pg l"/></div></div>}
  </div>
  <div className="chips">{MENU.map((c,k)=><button key={c.t} className={cv>=1&&i===k?'on':''} onClick={()=>go(k)}>{c.t}</button>)}</div></div></section>}

function FireSteam(){const[pos,setPos]=useState(50),ref=useRef(),touched=useRef(false)
 useEffect(()=>{let id,t0=performance.now();const f=t=>{if(!touched.current)setPos(50+38*Math.sin((t-t0)/1800));id=requestAnimationFrame(f)};id=requestAnimationFrame(f);return()=>cancelAnimationFrame(id)},[])
 const mv=e=>{touched.current=true;const r=ref.current.getBoundingClientRect();setPos(clamp((e.clientX-r.left)/r.width,.05,.95)*100)}
 return <section className="fs"><div className="marq"><span>Brew &amp; Bake · Slow Coffee · Fresh Bread · Brew &amp; Bake · Slow Coffee · Fresh Bread ·</span></div>
  <div className="frame" ref={ref} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);mv(e)}} onPointerMove={e=>e.buttons&&mv(e)}>
   <Vid className="v" src="/video/fire.mp4" poster="/img/fire-poster.jpg"/><Vid className="v" src="/video/steam.mp4" poster="/img/steam-poster.jpg"/>
   <style>{`.fs .v:nth-of-type(2){clip-path:inset(0 0 0 ${pos}%)}`}</style>
   <em className="lb a">02 Brew – single origin, slow pour</em><em className="lb b">03 Bake – butter, flour &amp; warm ovens</em>
   <div className="handle" style={{left:pos+'%'}}>↔</div></div>
  <div className="fs-act"><a className="btn" href="#book">Book a reservation</a><a className="card3d" href="#book"><b>Pick your seat in 3D</b><small>Explore the room →</small></a></div></section>}

function Moods(){const[a,setA]=useState(null);const list=[...MOODS,...MOODS]
 return <section className="moods"><p className="eyebrow">At the café this week</p><h2>Every day has a mood</h2><div className="mq"><div className="mt">{list.map((m,i)=>
  <article key={i} className={a===i?'on':''} style={{'--r':(i%2?2:-2)+'deg'}} onMouseEnter={()=>setA(i)} onMouseLeave={()=>setA(null)} onClick={()=>setA(a===i?null:i)}>
   <div className="ph"><Img src={m.img} alt={m.t}/><em>{m.day}</em></div><div className="bar"><h4>{m.t}</h4><span>→</span></div>
   <div className="det"><p><small>Category</small> {m.cat}</p><p>{m.d}</p></div></article>)}</div></div></section>}

function Booking({cart}){const mob=useMobile(),today=new Date()
 const days=[...Array(7)].map((_,i)=>{const d=new Date(today);d.setDate(d.getDate()+i);return{d,closed:!SITE.hours[d.getDay()]}})
 const[di,setDi]=useState(()=>Math.max(0,days.findIndex(x=>!x.closed))),[time,setTime]=useState(''),[zone,setZone]=useState(0),[g,setG]=useState(2),[name,setName]=useState(''),[ph,setPh]=useState(''),[done,setDone]=useState(false),[pic,setPic]=useState(0)
 useEffect(()=>{const t=setInterval(()=>setPic(p=>(p+1)%4),4000);return()=>clearInterval(t)},[])
 const items=DISHES.filter(d=>cart[d.id]),dl=days[di].d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})
 return <section id="book" className="booking"><div className="bcard">
  <div className="bphoto">{BOOK.zones.map(([z,img],k)=><Img key={z} className={k===(zone===pic?zone:pic)?'show':''} src={img} alt={z}/>)}<h2>Book a table</h2>
   {!mob&&<div className="live"><h4>Your ticket</h4><p>{dl}{time&&' · '+time}</p><p>{BOOK.zones[zone][0]} · {g} guests</p>{items.map(d=><p key={d.id}>{cart[d.id]}× {d.n}</p>)}</div>}</div>
  {done?<div className="bform"><h3>Thank you{name&&', '+name}!</h3><p>We'll confirm {dl} {time} by phone shortly.</p></div>:
  <div className="bform"><div className="chips">{days.map((x,i)=><button key={i} disabled={x.closed} className={di===i?'on':''} onClick={()=>setDi(i)}>{x.d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric'})}</button>)}</div>
   <div className="chips">{BOOK.times.map(t=><button key={t} className={time===t?'on':''} onClick={()=>setTime(t)}>{t}</button>)}</div>
   <div className="zones">{BOOK.zones.map(([z,img],k)=><button key={z} className={zone===k?'on':''} onClick={()=>{setZone(k);setPic(k)}}><Img src={img} alt=""/><span>{z}</span></button>)}</div>
   <div className="step"><span>Guests</span><button onClick={()=>setG(Math.max(1,g-1))}>−</button><b>{g}</b><button onClick={()=>setG(Math.min(20,g+1))}>+</button></div>
   <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="Phone" inputMode="tel" value={ph} onChange={e=>setPh(e.target.value)}/>
   <div className="acts"><button className="btn" disabled={!time||!name||ph.length<7} onClick={()=>setDone(true)}>Request my table</button><button className="btn ghost">Book in 3D view</button></div></div>}
 </div></section>}

export default function App(){const[cart,setCart]=useState({})
 return <><Hero/><SetTable cart={cart} setCart={setCart}/><Kitchen/><Dining/><Cocktails/><Offers/><Book/><FireSteam/><Moods/><Booking cart={cart}/>
  <footer>© {SITE.name} · {SITE.tag}</footer></>}
