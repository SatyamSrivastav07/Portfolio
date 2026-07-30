import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Briefcase, Github } from 'lucide-react';
import { experience } from '../../data/portfolioData';
import { projects } from '../../data/projects';
import { BrowserMockup, SectionTitle } from '../common/UI';

export function Experience() {
  return <section id="experience" className="content-section section-shell experience-section"><SectionTitle eyebrow="02 · Real-world experience" title="Learning by shipping." copy="Practical frontend experience inside a collaborative healthcare product team."/>
    <div className="timeline"><motion.div className="timeline-line" initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true,margin:'-120px'}} transition={{duration:1.2}}/><div className="timeline-date">{experience.duration}</div><motion.article className="experience-card" initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.7}}>
      <div className="card-kicker"><Briefcase size={17}/> {experience.type}</div><div className="experience-head"><div><h3>{experience.company}</h3><p>{experience.role}</p></div><span>{experience.location}</span></div>
      <ul>{experience.points.map((p,i)=><motion.li key={p} initial={{opacity:0,x:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.08}}>{p}</motion.li>)}</ul><div className="tag-list">{experience.tech.map(t=><i key={t}>{t}</i>)}</div>
    </motion.article></div>
  </section>;
}

function ProjectCard({ project, onOpen }) {
  const x=useMotionValue(0),y=useMotionValue(0); const glow=useMotionTemplate`radial-gradient(400px circle at ${x}px ${y}px, ${project.accent}24, transparent 72%)`;
  return <motion.article className="project-card" initial={{opacity:0,y:70}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-70px'}} transition={{duration:.7}} onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set(e.clientX-r.left);y.set(e.clientY-r.top);}} onClick={()=>onOpen(project)} data-cursor="View">
    <motion.div className="card-glow" style={{background:glow}}/><div className="project-info"><div className="project-meta"><span>{project.index} / Featured build</span>{project.status&&<b>{project.status}</b>}</div><h3>{project.title}<small>{project.subtitle}</small></h3><p>{project.description}</p>{project.note&&<small className="project-note">{project.note}</small>}<div className="tag-list">{project.tech.slice(0,6).map(t=><i key={t}>{t}</i>)}</div><div className="project-links"><button onClick={e=>{e.stopPropagation();onOpen(project)}}>Explore case study <ArrowUpRight size={16}/></button>{project.live&&<a href={project.live} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()} aria-label={`${project.title} live website`} data-cursor="Open"><ArrowUpRight/></a>}<a href={project.github} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()} aria-label={`${project.title} GitHub`} data-cursor="Open"><Github/></a></div></div><div className="project-visual"><BrowserMockup project={project}/><div className="tech-callout"><span>Engineering focus</span><p>{project.highlight}</p></div></div>
  </motion.article>;
}

export function Projects({ onOpen }) {
  return <section id="projects" className="content-section section-shell projects-section"><SectionTitle eyebrow="03 · Selected work" title="Products built end to end." copy="Not isolated screens—complete systems shaped around users, data, trust and production constraints."/><div className="projects-list">{projects.map(p=><ProjectCard key={p.id} project={p} onOpen={onOpen}/>)}</div></section>;
}
