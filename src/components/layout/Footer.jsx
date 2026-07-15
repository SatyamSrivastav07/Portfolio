import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function Footer() {
  return <footer><div><strong>Designed and developed by Satyam Srivastav.</strong><p>Built with React, motion and a lot of debugging.</p></div>
    <div className="footer-links"><a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>{personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>}<a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail/></a><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ArrowUp/></button></div>
    <small>© {new Date().getFullYear()} Satyam Srivastav</small>
  </footer>;
}
