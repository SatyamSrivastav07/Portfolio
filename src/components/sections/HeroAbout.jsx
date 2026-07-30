import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, MapPin, Radio } from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { personalInfo, roles, stats } from '../../data/portfolioData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Counter, MagneticButton, SectionTitle } from '../common/UI';
import profilePhoto from '../../assets/images/profile/satyam-profile.jpg';

const HeroScene = lazy(() => import('../animations/HeroScene'));

function RoleCycle() {
  const [index, setIndex] = useState(0);
  useEffect(() => { const timer = setInterval(() => setIndex(i => (i + 1) % roles.length), 2300); return () => clearInterval(timer); }, []);
  return <span className="role-cycle"><motion.span key={roles[index]} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }}>{roles[index]}</motion.span></span>;
}

export function Hero() {
  const desktop = useMediaQuery('(min-width: 1101px)'); const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return <section id="home" className="hero section-shell" aria-labelledby="hero-title">
    <div className="hero-grid-bg" aria-hidden="true" />
    {desktop && !reduced && <Suspense fallback={null}><HeroScene /></Suspense>}
    <div className="hero-copy">
      <motion.div className="availability" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.2}}><i/> Available for software engineering opportunities</motion.div>
      <h1 id="hero-title" aria-label="Satyam Srivastav">{'Satyam'.split('').map((c,i)=><motion.span key={i} initial={{opacity:0,y:50,rotateX:70}} animate={{opacity:1,y:0,rotateX:0}} transition={{delay:.14+i*.055,duration:.65}}>{c}</motion.span>)}<br/><em>{'Srivastav'.split('').map((c,i)=><motion.span key={i} initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{delay:.48+i*.055,duration:.6}}>{c}</motion.span>)}</em></h1>
      <div className="hero-role"><span>I work as a</span> <RoleCycle /></div>
      <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.9}}>Software Engineer building scalable, practical and user-focused digital products. I turn complex ideas into maintainable React, Node.js and MongoDB systems.</motion.p>
      <motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.05}}><MagneticButton href="#projects">Explore my work <ArrowDown size={16}/></MagneticButton><MagneticButton href={personalInfo.resume} download variant="secondary">Download resume</MagneticButton><a className="text-link" href="#contact">Contact me <span>↗</span></a></motion.div>
      <motion.div className="hero-social" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.15}}><span>Connect</span><a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-cursor="Open"><Github size={18}/></a><a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor="Open"><Linkedin size={18}/></a><a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={18}/></a></motion.div>
    </div>
    <motion.aside className="status-panel" initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{delay:1,duration:.7}}>
      <div className="terminal-head"><span><i/><i/><i/></span><small>developer.js</small></div>
      <pre><code><b>const</b> developer = {'{'}{`\n`}  name: <em>&quot;Satyam Srivastav&quot;</em>,{`\n`}  role: <em>&quot;Software Engineer&quot;</em>,{`\n`}  stack: [<em>&quot;React&quot;</em>, <em>&quot;Node.js&quot;</em>,{`\n`}          <em>&quot;MongoDB&quot;</em>],{`\n`}  mindset: <em>&quot;Build. Learn. Improve.&quot;</em>{`\n`}{'}'};</code></pre>
      <div className="system-status"><span><Radio size={14}/> Status</span><b>Open to opportunities</b><span><MapPin size={14}/> India · Full Stack · Backend · AI</span></div>
    </motion.aside>
    <a className="scroll-cue" href="#about" aria-label="Scroll to about"><span>Scroll to explore</span><i><ArrowDown/></i></a>
  </section>;
}

export function AboutStats() {
  const keywords = ['Full Stack Development','Backend Engineering','Problem Solving','System Design','Leadership','Continuous Learning'];
  return <>
    <section id="about" className="content-section section-shell about-section">
      <SectionTitle eyebrow="01 · Engineering mindset" title="Engineering ideas into real products." />
      <div className="about-layout"><div className="about-aside"><div className="about-index">ABOUT / 01</div><figure className="profile-card"><img src={profilePhoto} alt="Satyam Srivastav" loading="lazy" decoding="async"/><figcaption>Satyam Srivastav <span>Software Engineer</span></figcaption></figure></div><div className="about-copy">
        <motion.p initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>I am a 2026 Computer Science and Engineering graduate from KIET Group of Institutions. My primary stack includes <strong>React.js, Node.js, Express.js and MongoDB.</strong> I enjoy working across frontend and backend systems—from reusable interfaces to authentication, REST APIs, payment integrations, database models and deployment workflows.</motion.p>
        <motion.p initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>My approach is implementation-first. I learn by applying concepts to real projects, debugging practical issues and improving systems incrementally. Alongside development, I have solved <strong>more than 1300 DSA problems</strong> and continue to strengthen backend engineering and system design.</motion.p>
        <motion.p initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>Outside software, football has shaped my leadership, discipline and decision-making. I served as <strong>Captain of the FC KIET Football Team</strong> and represented the institution in multiple competitions.</motion.p>
      </div></div>
      <div className="keyword-marquee" aria-label="Core strengths"><div>{[...keywords,...keywords].map((k,i)=><span key={i}>{k}<i>✦</i></span>)}</div></div>
    </section>
    <section className="stats-section section-shell" aria-label="Technical statistics">{stats.map(s=><motion.article key={s.label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><b><Counter value={s.value} suffix={s.suffix}/></b><span>{s.label}</span></motion.article>)}</section>
  </>;
}
