import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/common/Preloader';
import CustomCursor from './components/animations/CustomCursor';
import ProjectModal from './components/common/ProjectModal';
import { Hero, AboutStats } from './components/sections/HeroAbout';
import { Experience, Projects } from './components/sections/Work';
import { Engineering, Skills, ProblemSolving } from './components/sections/Depth';
import { Contact, EducationExploring, Leadership } from './components/sections/JourneyContact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [project,setProject]=useState(null); const [loaded,setLoaded]=useState(false); const appRef=useRef(null); const closeModal=useCallback(()=>setProject(null),[]);
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduced)return;
    const lenis=new Lenis({duration:1.05,smoothWheel:true,wheelMultiplier:.85}); let frame;
    const raf=time=>{lenis.raf(time);frame=requestAnimationFrame(raf);}; frame=requestAnimationFrame(raf);
    lenis.on('scroll',ScrollTrigger.update);
    const context=gsap.context(()=>{
      gsap.utils.toArray('.content-section').forEach(section=>{const rule=section.querySelector('.section-title');if(rule)gsap.fromTo(rule,{borderColor:'rgba(91,140,255,0)'},{borderColor:'rgba(91,140,255,.22)',scrollTrigger:{trigger:section,start:'top 78%',end:'top 40%',scrub:1}});});
    },appRef);
    return()=>{cancelAnimationFrame(frame);lenis.destroy();context.revert();ScrollTrigger.getAll().forEach(t=>t.kill());};
  },[]);
  useEffect(()=>{
    const move=e=>{document.documentElement.style.setProperty('--mx',`${e.clientX}px`);document.documentElement.style.setProperty('--my',`${e.clientY}px`);};
    const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--scroll',max>0?window.scrollY/max:0);};
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('scroll',scroll,{passive:true});scroll();
    return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('scroll',scroll);};
  },[]);
  return <div ref={appRef} className={loaded?'app loaded':'app'}>
    <a className="skip-link" href="#main-content">Skip to main content</a><Preloader onDone={()=>setLoaded(true)}/><div className="scroll-progress" aria-hidden="true"/><div className="spotlight" aria-hidden="true"/><CustomCursor/><Navbar/>
    <main id="main-content"><Hero/><AboutStats/><Experience/><Projects onOpen={setProject}/><Engineering/><Skills/><ProblemSolving/><Leadership/><EducationExploring/><Contact/></main>
    <Footer/><ProjectModal project={project} onClose={closeModal}/>
  </div>;
}
