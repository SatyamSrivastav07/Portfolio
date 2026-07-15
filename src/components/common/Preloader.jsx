import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true); const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now(); let frame;
    const tick = now => { const p = Math.min(((now-start)/1080)*100,100); setProgress(Math.round(p)); if(p<100) frame=requestAnimationFrame(tick); else setTimeout(()=>{setVisible(false);onDone?.();},80); };
    frame=requestAnimationFrame(tick); return()=>cancelAnimationFrame(frame);
  }, [onDone]);
  const label = progress < 38 ? 'Initializing portfolio...' : progress < 76 ? 'Loading projects...' : 'Preparing experience...';
  return <AnimatePresence>{visible && <motion.div className="preloader" exit={{ y: '-100%' }} transition={{ duration: .5, ease: [0.77,0,0.18,1] }}><motion.div className="preloader-mark" initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}}>SS<span>.</span></motion.div><div className="preloader-meta"><span>{label}</span><b>{progress.toString().padStart(3,'0')}</b></div><div className="preloader-track"><motion.i style={{width:`${progress}%`}}/></div></motion.div>}</AnimatePresence>;
}
