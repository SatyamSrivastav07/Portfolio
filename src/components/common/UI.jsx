import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function SectionTitle({ eyebrow, title, copy }) {
  return <motion.div className="section-title" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7 }}>
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </motion.div>;
}

export function MagneticButton({ href, children, variant = 'primary', external = false, onClick, download, ariaLabel }) {
  const ref = useRef(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 }); const sy = useSpring(y, { stiffness: 250, damping: 18 });
  const move = (event) => { const rect = ref.current.getBoundingClientRect(); x.set((event.clientX - rect.left - rect.width / 2) * .18); y.set((event.clientY - rect.top - rect.height / 2) * .18); };
  const leave = () => { x.set(0); y.set(0); };
  const props = { ref, className: `button ${variant}`, onMouseMove: move, onMouseLeave: leave, style: { x: sx, y: sy }, onClick, 'aria-label': ariaLabel };
  const content = <>{children}{external && <ArrowUpRight size={16} aria-hidden="true" />}</>;
  return href ? <motion.a {...props} href={href} download={download} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} data-cursor={external ? 'Open' : ''}>{content}</motion.a> : <motion.button {...props}>{content}</motion.button>;
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null); const visible = useInView(ref, { once: true }); const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible || typeof value !== 'number') return;
    const start = performance.now(); const duration = 1300;
    let frame;
    const tick = (now) => { const progress = Math.min((now - start) / duration, 1); setCount(Math.floor(value * (1 - Math.pow(1 - progress, 3)))); if (progress < 1) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick); return () => cancelAnimationFrame(frame);
  }, [visible, value]);
  return <span ref={ref}>{typeof value === 'number' ? count : value}{suffix}</span>;
}

export function BrowserMockup({ project }) {
  const screenshot = project.images?.[0];
  return <div className={`browser-mockup mock-${project.id}`} style={{ '--accent': project.accent }}>
    <div className="browser-bar"><i /><i /><i /><span>{project.id}.app</span></div>
    {screenshot ? <div className="project-screenshot"><img src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" /></div> : <div className="mock-body">
      <div className="mock-sidebar"><b>{project.title.slice(0, 1)}</b>{[1,2,3,4].map(i => <i key={i} />)}</div>
      <div className="mock-content"><small>LIVE SYSTEM</small><h4>{project.title}</h4><div className="mock-chart">{[38,62,48,78,54,88,65].map((h,i)=><i key={i} style={{height: `${h}%`}} />)}</div><div className="mock-row"><span/><span/><span/></div></div>
    </div>}
  </div>;
}
