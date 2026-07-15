import { motion } from 'framer-motion';
import { Check, Copy, Github, Mail, MapPin, Phone, Send, Trophy } from 'lucide-react';
import { useState } from 'react';
import { achievements } from '../../data/achievements';
import { education, exploring, personalInfo } from '../../data/portfolioData';
import { MagneticButton, SectionTitle } from '../common/UI';
import footballTeam from '../../assets/images/football/footballTeam.jpeg';
import captainTrophy from '../../assets/images/football/captain-trophy.png';
import matchAction from '../../assets/images/football/match-action.jpg';

export function Leadership() {
  const [all,setAll]=useState(false); const shown=all?achievements:achievements.slice(-6);
  return <section id="journey" className="content-section section-shell leadership-section"><div className="pitch-lines" aria-hidden="true"><i/><i/><i/><i/></div><SectionTitle eyebrow="07 · Captaincy" title="Leadership beyond the codebase."/>
    <div className="leadership-layout"><div><div className="captain-badge"><span>C</span><div><small>CAPTAIN</small><b>FC KIET</b></div></div><p className="large-copy">Football has shaped my approach to teamwork, discipline, accountability and decision-making.</p><p>As Captain of the FC KIET Football Team, I coordinated players, supported team preparation and performed under competitive pressure.</p><ul><li>Represented at State Level football competitions</li><li>Led teams across multiple college tournaments</li><li>Developed communication and decisions under pressure</li><li>Balanced academics, development, DSA and sport</li></ul></div><div className="formation" aria-hidden="true">{[1,2,3,4,5,6,7,8,9,10,11].map((n,i)=><motion.i key={n} initial={{scale:0}} whileInView={{scale:1}} viewport={{once:true}} transition={{delay:i*.06}}><span>{n}</span></motion.i>)}</div></div>
    <div className="football-gallery" aria-label="FC KIET football highlights"><figure className="football-team"><img src={footballTeam} alt="FC KIET football team and tournament moments" loading="lazy" decoding="async"/><figcaption>FC KIET · Team</figcaption></figure><figure><img src={captainTrophy} alt="FC KIET players celebrating with a trophy" loading="lazy" decoding="async"/><figcaption>Built together · Earned together</figcaption></figure><figure><img src={matchAction} alt="Satyam Srivastav in football match action" loading="lazy" decoding="async"/><figcaption>Match day </figcaption></figure></div>
    <div className="trophy-head"><div><span>Trophy wall</span><h3>Built together. Earned together.</h3></div><button onClick={()=>setAll(!all)} aria-expanded={all}>{all?'Show highlights':'View all achievements'}</button></div>
    <motion.div className="trophy-wall" layout>{shown.map((a,i)=><motion.article layout key={`${a.event}-${a.year}`} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{delay:i*.035}}><Trophy/><small>{a.year}</small><h4>{a.event}</h4><p>{a.result}</p></motion.article>)}</motion.div>
  </section>;
}

export function EducationExploring() {
  return <><section className="content-section section-shell education-section"><SectionTitle eyebrow="08 · Education" title="The academic journey."/><div className="education-list">{education.map((item,i)=><motion.article key={`${item.place}-${item.program}`} initial={{opacity:0,x:i%2?-30:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><span>0{i+1}</span><div><small>{item.period} · {item.location}</small><h3>{item.place}</h3><p>{item.program}</p></div><b>{item.result}</b></motion.article>)}</div></section>
    <section className="content-section section-shell exploring-section"><SectionTitle eyebrow="09 · In progress" title="Currently leveling up." copy="I am strengthening backend and system design knowledge by applying each concept through practical implementation."/><div className="explore-grid">{exploring.map((x,i)=><motion.article key={x} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.045}}><span>{String(i+1).padStart(2,'0')}</span><h3>{x}</h3><i/></motion.article>)}</div></section></>;
}

export function Contact() {
  const [state,setState]=useState('idle'); const [errors,setErrors]=useState({}); const [copied,setCopied]=useState(false);
  const submit=async e=>{e.preventDefault();const data=new FormData(e.currentTarget);const next={};if(!data.get('name').trim())next.name='Please enter your name.';if(!/^\S+@\S+\.\S+$/.test(data.get('email')))next.email='Enter a valid email address.';if(!data.get('subject').trim())next.subject='Please add a subject.';if(data.get('message').trim().length<12)next.message='Please include at least 12 characters.';setErrors(next);if(Object.keys(next).length)return;setState('loading');await new Promise(r=>setTimeout(r,650));const subject=encodeURIComponent(data.get('subject'));const body=encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`);window.location.href=`mailto:${personalInfo.email}?subject=${subject}&body=${body}`;setState('success');};
  const copy=async()=>{await navigator.clipboard.writeText(personalInfo.email);setCopied(true);setTimeout(()=>setCopied(false),1800);};
  return <section id="contact" className="content-section section-shell contact-section"><SectionTitle eyebrow="10 · Get in touch" title="Let’s build something meaningful." copy="I am open to software engineering, full stack, backend and React.js opportunities—for roles, collaborations or technical discussions."/>
    <div className="contact-layout"><aside><div className="contact-big">Have an opportunity<br/>or an idea? <em>Say hello.</em></div><div className="contact-details"><a href={`mailto:${personalInfo.email}`}><Mail/>{personalInfo.email}</a><button onClick={copy}>{copied?<Check/>:<Copy/>}{copied?'Copied':'Copy email'}</button><a href={`tel:${personalInfo.phone}`}><Phone/>{personalInfo.phone}</a><span><MapPin/>India</span><a href={personalInfo.github} target="_blank" rel="noreferrer"><Github/>{personalInfo.github.replace('https://github.com/','github.com/')}</a></div></aside>
      <form onSubmit={submit} noValidate><div className="field-row"><Field name="name" label="Your name" error={errors.name}/><Field name="email" label="Email address" type="email" error={errors.email}/></div><Field name="subject" label="Subject" error={errors.subject}/><Field name="message" label="Tell me about the opportunity" textarea error={errors.message}/><MagneticButton variant="primary">{state==='loading'?'Preparing message…':<>Send message <Send size={16}/></>}</MagneticButton><div className="form-status" aria-live="polite">{state==='success'&&'Your email app should now be ready with the message.'}</div></form></div>
  </section>;
}

function Field({name,label,type='text',textarea,error}) { const Tag=textarea?'textarea':'input'; return <label className={error?'has-error':''}><span>{label}</span><Tag name={name} type={textarea?undefined:type} rows={textarea?5:undefined} aria-invalid={!!error} aria-describedby={error?`${name}-error`:undefined}/>{error&&<small id={`${name}-error`}>{error}</small>}</label>; }
