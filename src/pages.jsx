import {useState,useRef,useEffect} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import FoldText from './bits/FoldText';import PixelCard from './bits/PixelCard';import HoldButton from './bits/HoldButton';import Silk from './bits/Silk';
import {SERVICES,GALLERY,PHONES,ADDRESS,wa} from './data';
gsap.registerPlugin(ScrollTrigger);
const Img=({i,className='',eager,alt=''})=><img src={`/img/${i}.webp`} srcSet={`/img/${i}s.webp 640w, /img/${i}.webp 1344w`} sizes="(min-width:768px) 50vw, 100vw" alt={alt} loading={eager?'eager':'lazy'} decoding="async" className={`object-cover ${className}`}/>;
const Fig=({i,alt,className,eager})=><figure><Img i={i} alt={`Illustration: ${alt}`} className={className} eager={eager}/><figcaption className="mt-2 text-sm">{i==='24'?'Illustrative image, not our storefront':'Illustrative image'}</figcaption></figure>;

export function Page({page}){
 const root=useRef();
 useEffect(()=>{const m=gsap.matchMedia(root);m.add('(prefers-reduced-motion: no-preference)',()=>{gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}))});return()=>m.revert()},[]);
 const home=page.p==='/';
 return <div ref={root}>
  <section className="bg-olive text-cream py-12 md:py-20"><div className="wrap grid items-center gap-10 md:grid-cols-2">
   <div><h1 className="text-5xl lg:text-7xl">{home?<FoldText text={page.h} splitBy="word" fontSize="inherit" fontWeight={400}/>:page.h}</h1><p className="mt-6 max-w-lg text-lg">{page.lead}</p>
    <div className="mt-8 flex flex-wrap gap-3"><a className="btn btn-gold" href={wa(`Hello, I would like to ask about ${home?'an appointment':page.n}.`)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a><a className="btn bg-cream text-ink" href={`tel:${PHONES[0].replace(/ /g,'')}`}>Call {PHONES[0]}</a></div></div>
   <Fig i={page.i} alt={page.n} eager className={(page.i==='22'?'object-right ':'')+"arch mx-auto aspect-[4/5] w-full max-w-md"}/></div></section>
  {home&&<Home/>}
  {page.rows.map((r,k)=><section key={r.t} className={k%2?'bg-white py-16':'py-16'}><div className="wrap grid items-center gap-10 md:grid-cols-2" data-reveal>
    <div className={k%2?'md:order-2':''}><h2>{r.t}</h2><p className="mt-4 max-w-md text-lg">{r.d}</p><p className="mt-4 font-semibold">Price and duration: [to be confirmed]</p><Link className="btn mt-6" to={`/contact?service=${encodeURIComponent(page.p==='/about'?'':page.n)}`}>Send an enquiry</Link></div>
    <Fig i={r.i} alt={r.t} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-md"/></div></section>)}
  {page.p==='/gallery'&&<Gallery/>}
  {page.p==='/offers'&&<Offers/>}
  {page.p==='/contact'&&<Contact/>}
 </div>}

function Home(){return <>
 <section className="wrap py-20"><h2>What would you like done?</h2><div className="mt-10">{SERVICES.map(s=><Link key={s.p} to={s.p} data-reveal className="group grid grid-cols-[1fr_5rem] md:grid-cols-[1fr_1.4fr_7rem] items-center gap-5 border-t border-gold py-6"><h3 className="text-2xl md:text-3xl group-hover:underline">{s.n}</h3><p className="max-md:hidden">{s.lead}</p><Img i={s.i} className="arch aspect-[4/5] w-full"/></Link>)}</div><p className="text-sm">Images are illustrative.</p></section>
 <section className="bg-white py-20"><div className="wrap grid items-center gap-10 md:grid-cols-2" data-reveal><Fig i="23" alt="salon reception" className="aspect-[4/5] w-full max-w-md rounded-md"/><div><h2>Visit us on Mall Road</h2><p className="mt-4 text-lg">{ADDRESS}. Opening hours are [to be confirmed], so please call or message before you come.</p><div className="mt-6 flex flex-wrap gap-3"><Link className="btn" to="/contact">Contact and directions</Link><Link className="btn btn-gold" to="/gallery">Browse the gallery</Link></div></div></div></section></>}

function Gallery(){
 const [f,setF]=useState('All');const [open,setOpen]=useState();const dlg=useRef();
 const list=f==='All'?Object.values(GALLERY).flat():GALLERY[f];
 return <section className="wrap py-16"><div className="flex flex-wrap gap-2">{['All',...Object.keys(GALLERY)].map(k=><button key={k} aria-pressed={f===k} onClick={()=>setF(k)} className={`btn ${f===k?'':'bg-white text-ink'}`}>{k}</button>)}</div>
  <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{list.map((i,k)=><button key={i} onClick={()=>{setOpen(i);dlg.current.showModal()}} aria-label={`Enlarge ${f} image ${k+1}`} className="cursor-zoom-in overflow-hidden rounded-md"><Img i={i} alt="Illustrative salon reference" className="aspect-[4/5] w-full transition duration-500 hover:scale-105"/></button>)}</div>
  <dialog ref={dlg} onClick={()=>dlg.current.close()} className="m-auto bg-transparent text-cream">{open&&<img src={`/img/${open}.webp`} alt="Illustrative salon reference, enlarged" className="max-h-[80svh] max-w-[92vw]"/>}<button className="btn btn-gold mt-3" autoFocus>Close</button></dialog></section>}

function Offers(){
 const packs=[['Occasion ready','Makeup and hairstyling for a party or function.'],['Wedding planning','Bridal makeup, hair, skin and nails, discussed together.'],['Slow afternoon','Spa, head massage and skin care in one visit.']];
 return <><section className="wrap py-16"><h2>Starting points, not yet confirmed packages</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{packs.map(([t,d])=><PixelCard key={t} theme="light" colors={['#C69A62','#1A422F']} opacity={.3} radius={6} style={{width:'100%',height:340}}><div className="p-6 text-center"><h3 className="text-2xl">{t}</h3><p className="my-3">{d}</p><p className="mb-4 font-semibold">Price: [to be confirmed]</p><a className="btn" href={wa(`Hello, please share details for: ${t}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a></div></PixelCard>)}</div></section>
 <section className="relative h-80 bg-olive"><div className="absolute inset-0"><Silk color="#1A422F" sheenColor="#C69A62" speed={3}/></div><p className="relative wrap flex h-full items-center font-display text-3xl text-cream">Planning for a date? Tell us early.</p></section></>}

function Contact(){
 const [q]=useSearchParams();const form=useRef();
 const [today]=useState(()=>new Date().toLocaleDateString('en-CA'));
 const send=()=>{if(!form.current.reportValidity())return;const d=Object.fromEntries(new FormData(form.current));location.assign(wa(`Appointment enquiry\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nPreferred date: ${d.date||'Flexible'}\nNotes: ${d.notes||'-'}`))};
 return <section className="wrap grid gap-12 py-16 md:grid-cols-2">
  <form ref={form} onSubmit={e=>{e.preventDefault();send()}} className="grid gap-4"><h2>Your enquiry</h2>
   <label>Name<input name="name" required autoComplete="name"/></label>
   <label>Phone<input name="phone" type="tel" required pattern="[+0-9 ()\-]{10,}" title="Enter at least 10 digits" autoComplete="tel"/></label>
   <label>Service<select name="service" required defaultValue={q.get('service')||''}><option value="">Choose a service</option>{SERVICES.map(s=><option key={s.p}>{s.n}</option>)}</select></label>
   <label>Preferred date (optional)<input name="date" type="date" min={today}/></label>
   <label>Notes (optional)<textarea name="notes" rows="3"/></label>
   <button className="btn">Continue to WhatsApp</button>
   <HoldButton holdTime={1200} onHold={send} backgroundColor="#C69A62" textColor="#02110C" fillColor="#1A422F" doneLabel="Opening WhatsApp">Or press and hold to send</HoldButton>
   <p className="text-sm">Your details are placed in a WhatsApp message for you to review and send. This website does not store them.</p></form>
  <div><h2>Find us</h2><p className="mt-4">{ADDRESS}</p>{PHONES.map(n=><a key={n} className="btn mt-3 mr-3" href={`tel:${n.replace(/ /g,'')}`}>Call {n}</a>)}<p className="mt-4">Opening hours: [to be confirmed]</p>
   <iframe title="Map to Seven Skies Salon address" loading="lazy" className="mt-5 h-96 w-full rounded-md border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}/>
   <a className="mt-3 inline-block underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Seven Skies Salon, '+ADDRESS)}`}>Open in Google Maps</a></div></section>}

export const NotFound=()=><section className="wrap py-32"><h1 className="text-5xl">Page not found</h1><Link className="btn mt-6" to="/">Go to Home</Link></section>;
