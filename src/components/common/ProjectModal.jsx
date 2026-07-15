import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BrowserMockup, MagneticButton } from './UI';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null); const modalRef = useRef(null);
  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement; document.body.style.overflow = 'hidden'; closeRef.current?.focus();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') { const nodes = modalRef.current.querySelectorAll('a,button,[tabindex]:not([tabindex="-1"])'); const first=nodes[0],last=nodes[nodes.length-1]; if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }
    };
    document.addEventListener('keydown',key); return()=>{document.body.style.overflow='';document.removeEventListener('keydown',key);previous?.focus();};
  },[project,onClose]);
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <motion.div ref={modalRef} className="project-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{opacity:0,y:70,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:50,scale:.98}} transition={{type:'spring',damping:28,stiffness:260}}>
      <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details"><X/></button>
      <div className="modal-hero"><div><span className="eyebrow"><i/> Case study · {project.index}{project.status && ` · ${project.status}`}</span><h2 id="modal-title">{project.title}</h2><p>{project.description}</p>{project.note&&<small className="project-note">{project.note}</small>}</div><BrowserMockup project={project}/></div>
      <div className="modal-grid"><article><span>01 · Problem</span><h3>What needed solving</h3><p>{project.problem}</p></article><article><span>02 · Architecture</span><h3>How it works</h3><p>{project.architecture}</p></article></div>
      <div className="modal-grid"><article><span>03 · Key features</span><ul>{project.features.map(x=><li key={x}>{x}</li>)}</ul></article><article><span>04 · Engineering challenges</span><ul>{project.challenges.map(x=><li key={x}>{x}</li>)}</ul></article></div>
      {project.images?.length > 1 && <div className="modal-gallery" aria-label={`${project.title} screenshots`}>{project.images.map(image=><figure key={image.label}><img src={image.src} alt={image.alt} loading="lazy" decoding="async"/><figcaption>{image.label}</figcaption></figure>)}</div>}
      <div className="modal-highlight"><span>Engineering highlight</span><p>{project.highlight}</p></div>
      <article className="modal-stack"><span>Technology stack</span><div className="tag-list">{project.tech.map(x=><i key={x}>{x}</i>)}</div></article>
      <article className="modal-future"><span>Future improvements</span><div>{project.future.map(x=><i key={x}>{x}</i>)}</div></article>
      <div className="modal-actions"><MagneticButton href={project.github} external><Github size={16}/> View source</MagneticButton>{project.live&&<MagneticButton href={project.live} external variant="secondary">Live product <ArrowUpRight size={16}/></MagneticButton>}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
