import { motion } from 'framer-motion';
import { ArrowUpRight, Braces, CheckCircle2, Database, Network, ServerCog, ShieldCheck, WalletCards } from 'lucide-react';
import { engineeringModules, personalInfo } from '../../data/portfolioData';
import { skillGroups } from '../../data/skills';
import { SectionTitle } from '../common/UI';

const icons = [ShieldCheck, ServerCog, Database, WalletCards, Network, Braces];

export function Engineering() {
  return <section className="content-section section-shell engineering-section">
    <SectionTitle eyebrow="04 · Under the hood" title="Beyond the UI." copy="The system modules that turn interfaces into reliable products."/>
    <div className="module-map" aria-hidden="true"><i/><i/><i/></div>
    <div className="module-grid">{engineeringModules.map((module,index)=>{
      const Icon=icons[index];
      return <motion.article key={module.title} initial={{opacity:0,scale:.94}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} whileHover={{y:-7}} transition={{delay:index*.06}}>
        <div><Icon/><span>{module.code}</span></div><h3>{module.title}</h3><ul>{module.items.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul>
      </motion.article>;
    })}</div>
  </section>;
}

export function Skills() {
  const categories=Object.keys(skillGroups);
  return <section id="skills" className="content-section section-shell skills-section">
    <SectionTitle eyebrow="05 · Technical toolkit" title="A connected skills ecosystem." copy="Tools selected by the problem—not displayed as arbitrary percentage scores."/>
    <div className="skills-console">
      <div className="skills-core"><span>SS</span><small>FULL STACK + AI<br/>ENGINEERING</small>{categories.map((category,index)=><i key={category} style={{transform:`rotate(${index*(360/categories.length)}deg) translateX(92px)`}}/>)}</div>
      <div className="skill-groups">{categories.map((category,index)=><motion.article key={category} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.05}}><header><span>0{index+1}</span><h3>{category}</h3></header><div>{skillGroups[category].map(skill=><motion.i key={skill} whileHover={{y:-3,scale:1.03}} tabIndex="0">{skill}</motion.i>)}</div></motion.article>)}</div>
    </div>
  </section>;
}

export function ProblemSolving() {
  const path=['Understand','Break Down','Choose Structure','Implement','Test','Optimize'];
  const topics=['Arrays & strings','Linked lists','Stacks & queues','Trees & graphs','Recursion & backtracking','Dynamic programming','Greedy algorithms','Binary search & hashing'];
  return <section className="content-section section-shell dsa-section">
    <SectionTitle eyebrow="06 · Algorithms" title="Problem solving is part of my engineering process."/>
    <div className="dsa-layout">
      <div>
        <p className="large-copy">Solved <strong>1300+ DSA problems</strong> across LeetCode and CodeChef, building a strong foundation that informs application logic and backend performance.</p>
        <p>Winner of the <strong>Innotech’22 Coding Hackathon.</strong></p>
        <div className="dsa-profile-links">
          <a href={personalInfo.leetcode} target="_blank" rel="noopener noreferrer">LeetCode profile <ArrowUpRight/></a>
          <a href={personalInfo.codechef} target="_blank" rel="noopener noreferrer">CodeChef profile <ArrowUpRight/></a>
        </div>
        <div className="topic-cloud">{topics.map(topic=><span key={topic}>{topic}</span>)}</div>
      </div>
      <motion.div className="complexity-orbit" initial={{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}>
        <div><span>O(1)</span><span>O(log n)</span><span>O(n)</span><span>O(n log n)</span><b>THINK<br/>THEN BUILD</b></div>
      </motion.div>
    </div>
    <div className="process-path">{path.map((step,index)=><motion.div key={step} initial={{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:index*.1}}><span>0{index+1}</span><b>{step}</b>{index<path.length-1&&<i>→</i>}</motion.div>)}</div>
  </section>;
}
