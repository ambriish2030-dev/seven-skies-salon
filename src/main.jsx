import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import {useState,useEffect,useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {PAGES,PHONES,ADDRESS,wa} from './data';
import {Page,NotFound} from './pages';
import './index.css';
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const FROM={'/about':{y:80},'/hair':{clipPath:'inset(30% 35% round 999px)'},'/skin':{opacity:0},'/makeup-bridal':{y:120,scale:.96},'/nails':{y:80},'/spa':{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'},'/gallery':{opacity:0},'/offers':{y:120,scale:.96},'/contact':{clipPath:'inset(30% 35% round 999px)'}};
const TO={'/hair':{clipPath:'inset(0% 0% round 0px)'},'/contact':{clipPath:'inset(0% 0% round 0px)'},'/spa':{clipPath:'polygon(0 0,200% 0,100% 100%,0 100%)'}};
function Nav(){
 const [open,setOpen]=useState(false);const {pathname}=useLocation();
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 return <header className="sticky top-0 z-40 bg-ink text-cream">
  <div className="wrap flex h-18 items-center justify-between gap-4"><Link to="/" className="font-display text-2xl">Seven Skies Salon</Link>
  <div className="flex gap-3"><Link to="/contact" className="btn btn-gold max-sm:hidden">Book a visit</Link><button className="btn xl:hidden" aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div></div>
  <nav id="menu" aria-label="Main" className={`${open?'grid':'hidden'} wrap max-h-[75svh] overflow-y-auto pb-3 sm:grid-cols-2 xl:flex xl:justify-between`}>
   {PAGES.map(x=><NavLink key={x.p} to={x.p} end className={({isActive})=>`block py-2.5 text-sm border-b-2 ${isActive?'border-gold text-gold':'border-transparent hover:text-gold'}`}>{x.n}</NavLink>)}</nav>
 </header>}
function App(){
 const {pathname}=useLocation();const main=useRef();const cover=useRef();const first=useRef(true);
 useLayoutEffect(()=>{
  const page=PAGES.find(x=>x.p===(pathname.replace(/\/$/,'')||'/'));
  document.title=page?`${page.n} | Seven Skies Salon, Shimla`:'Page not found | Seven Skies Salon';
  document.querySelector('meta[name=description]').content=page?.lead??'';
  scrollTo(0,0);
  if(first.current||still())return;
  const c=gsap.context(()=>{gsap.fromTo(main.current,FROM[pathname]??{opacity:0},{opacity:1,y:0,scale:1,...TO[pathname],duration:.8,ease:'power3.out',clearProps:'all'})});
  return()=>c.revert()},[pathname]);
 useEffect(()=>{first.current=false;
  const c=gsap.context(()=>gsap.to(cover.current,{yPercent:-100,delay:still()?0:.5,duration:still()?0:.8,ease:'power3.inOut',onComplete:()=>gsap.set(cover.current,{display:'none'})}));
  return()=>c.revert()},[]);
 return <>
  <div ref={cover} aria-hidden="true" className="fixed inset-0 z-50 grid place-items-center bg-ink font-display text-4xl text-cream pointer-events-none">Seven Skies Salon</div>
  <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Nav/>
  <main id="main" ref={main}><Routes>{PAGES.map(x=><Route key={x.p} path={x.p} element={<Page key={x.p} page={x}/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></main>
  <footer className="bg-ink text-cream pt-16 pb-28"><div className="wrap grid gap-8 md:grid-cols-3">
   <div><h2>Seven Skies Salon</h2><p className="mt-3">{ADDRESS}</p></div>
   <div>{PHONES.map(n=><a key={n} className="block py-2 underline" href={`tel:${n.replace(/ /g,'')}`}>Call {n}</a>)}<a className="block py-2 underline" href={wa()} target="_blank" rel="noreferrer">WhatsApp {PHONES[0]}</a></div>
   <p>Opening hours: [to be confirmed]<br/>Social profiles: [links to be added]<br/><span className="text-gold">All images on this website are illustrative. They do not show our actual salon, team or clients.</span></p></div></footer>
  <a href={wa()} target="_blank" rel="noreferrer" className="btn btn-gold fixed right-4 bottom-4 z-30 shadow-xl">WhatsApp us</a>
 </>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
