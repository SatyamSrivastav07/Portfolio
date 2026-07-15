import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems, personalInfo } from '../../data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false); const [active, setActive] = useState('home'); const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40); onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-40% 0px -52%' });
    navItems.forEach(([, id]) => { const node = document.getElementById(id); if (node) observer.observe(node); });
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };
  return <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
    <a className="logo" href="#home" aria-label="Satyam Srivastav home">SS<span>.</span></a>
    <nav className="desktop-nav" aria-label="Primary">{navItems.map(([label,id]) => <button className={active===id?'active':''} onClick={()=>go(id)} key={id}>{label}</button>)}</nav>
    <a className="resume-nav" href={personalInfo.resume} download><Download size={15}/>Resume</a>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile">
      {navItems.map(([label,id],i) => <motion.button initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*.04}} onClick={()=>go(id)} key={id}>{label}<span>0{i+1}</span></motion.button>)}
      <a href={personalInfo.resume} download>Download Resume <Download size={17}/></a>
    </motion.nav>}</AnimatePresence>
  </header>;
}
