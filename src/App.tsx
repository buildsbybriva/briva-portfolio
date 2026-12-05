import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Braces, Check, ChevronRight, Code2, Database,
  Github, Linkedin, Mail, Menu, Network, Server, ShieldCheck, Sparkles,
  Terminal, Workflow, X, Zap, Layers3, Cloud, LockKeyhole
} from 'lucide-react';
import { profile, projects } from './config';

type Project = (typeof projects)[number];

function hasSeenIntro() {
  try { return sessionStorage.getItem('briva-laptop-intro') === 'seen'; } catch { return false; }
}

function LaptopIntro({ onFinish }: { onFinish: () => void }) {
  return (
    <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .75 } }}>
      <div className="intro-grain" />
      <div className="intro-caption-top"><span>BP / PERSONAL WORKSPACE</span><span>INITIALISING</span></div>
      <div className="bag-scene">
        <div className="bag-halo" />
        <div className="bag-body">
          <div className="bag-pocket" />
          <div className="bag-handle" />
          <div className="zipper-track"><span className="zipper-pull" /></div>
          <div className="laptop-lid">
            <div className="laptop-screen-content">
              <span className="screen-kicker">ENGINEERING / PERSONAL PORTFOLIO</span>
              <strong>Briva Puri<span>.</span></strong>
              <i />
              <small>BACKEND · AUTOMATION · SYSTEMS</small>
            </div>
          </div>
          <div className="laptop-base"><div className="keyboard-lines"/><div className="trackpad"/></div>
        </div>
        <div className="bag-floor-shadow" />
      </div>
      <div className="intro-bottom"><span>UNZIP. OPEN. EXPLORE.</span><button onClick={onFinish}>Skip intro <ArrowUpRight size={14}/></button></div>
    </motion.div>
  );
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className={`social-links ${compact ? 'social-compact' : ''}`}>
    <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github /></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
    <a href="mailto:" aria-label="Email" title="Email"><Mail /></a>
  </div>;
}

function PenguinDock() {
  const [open, setOpen] = useState(false);
  return <div className={`penguin-dock ${open ? 'penguin-open' : ''}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
    <AnimatePresence>{open && <motion.div className="penguin-popover" initial={{ opacity: 0, y: 12, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: .96 }}>
      <span className="popover-label">FIND ME AROUND</span>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a>
      <a href="mailto:"><Mail/> Email <ArrowUpRight/></a>
    </motion.div>}</AnimatePresence>
    <button className="penguin-button" onClick={() => setOpen(!open)} aria-label="Open social links" aria-expanded={open}>
      <span className="penguin-art"><i className="p-wing p-wing-left"/><i className="p-wing p-wing-right"/><i className="p-belly"/><i className="p-eye p-eye-left"/><i className="p-eye p-eye-right"/><i className="p-beak"/><i className="p-foot p-foot-left"/><i className="p-foot p-foot-right"/></span>
      <span className="penguin-pulse"/>
    </button>
    <span className="penguin-label">say hello</span>
  </div>;
}

function ActivityWidget() {
  const cells = useMemo(() => Array.from({ length: 91 }, (_, i) => ((i * 7 + Math.floor(i / 7) * 3) % 5)), []);
  return <div className="activity-widget glass-panel">
    <div className="activity-head"><div><span className="activity-dot"/><b>GITHUB ACTIVITY</b></div><a href={profile.github} target="_blank" rel="noreferrer">VIEW PROFILE <ArrowUpRight size={13}/></a></div>
    <div className="activity-graph" aria-label="Decorative GitHub-inspired activity animation">
      {cells.map((level, i) => <span key={i} className={`activity-cell level-${level}`} />)}
      <svg className="snake-path" viewBox="0 0 630 76" preserveAspectRatio="none" aria-hidden="true"><path d="M8 57 C42 57 40 18 82 18 S122 57 165 57 S206 18 248 18 S290 57 332 57 S374 18 416 18 S458 57 500 57 S542 18 584 18 S608 34 622 34" /></svg>
    </div>
    <div className="activity-foot"><span>BUILDING · BREAKING · REFINING</span><span className="activity-legend"><i/> <i/> <i/> <i/> <i/></span></div>
  </div>;
}

function ProjectArtwork({ id }: { id: string }) {
  if (id === 'archer') return <div className="artwork artwork-archer">
    <div className="archer-document"><span/><span/><span/><span/></div><div className="archer-connect c1"/><div className="archer-connect c2"/><div className="archer-core"><ShieldCheck/><b>ACCESS</b><small>CONTROL</small></div><div className="archer-node"><Database/><small>VECTOR</small></div><div className="artwork-caption">RETRIEVAL WITH PERMISSIONS</div>
  </div>;
  if (id === 'eigen') return <div className="artwork artwork-eigen">
    <div className="eigen-flow"><span className="flow-icon orange"><Zap/></span><i/><span className="flow-icon purple"><Workflow/></span><i/><span className="flow-icon lavender"><Check/></span></div><div className="eigen-orbit orbit-one"/><div className="eigen-orbit orbit-two"/><div className="artwork-caption">EVENT → LOGIC → ACTION</div>
  </div>;
  return <div className="artwork artwork-forge">
    <div className="forge-hub"><Network/><b>FORGE</b></div><div className="forge-spoke spoke-a"><Braces/><small>PLAN</small></div><div className="forge-spoke spoke-b"><Terminal/><small>EXECUTE</small></div><div className="forge-spoke spoke-c"><Check/><small>VERIFY</small></div><div className="artwork-caption">A COORDINATED TASK GRAPH</div>
  </div>;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div className="project-modal glass-panel" initial={{ opacity: 0, y: 22, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button>
      <span className="modal-kicker">PROJECT / {project.status.toUpperCase()}</span><h2>{project.name}</h2><h3>{project.subtitle}</h3><p>{project.detail}</p>
      <h4>WORKFLOW MAP</h4><div className="modal-flow">{project.flow.map((step, i) => <div key={step}><span>{String(i + 1).padStart(2, '0')}</span><b>{step}</b>{i < project.flow.length - 1 && <ChevronRight/>}</div>)}</div>
      <h4>TECHNOLOGIES</h4><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <h4>IN THE PIPELINE</h4><ul>{project.next.map(item => <li key={item}><ArrowUpRight/>{item}</li>)}</ul>
      <small className="modal-note">Planned work is shown separately from implemented functionality.</small>
    </motion.div>
  </motion.div>;
}

function App() {
  const [intro, setIntro] = useState(!hasSeenIntro());
  const [selected, setSelected] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { if (!intro) return; const timer = window.setTimeout(finishIntro, 5600); return () => window.clearTimeout(timer); }, [intro]);
  function finishIntro() { try { sessionStorage.setItem('briva-laptop-intro', 'seen'); } catch {} setIntro(false); }
  const nav = [{ label: 'Builds', id: 'builds' }, { label: 'Toolkit', id: 'toolkit' }];

  return <div className="site-shell" onPointerMove={(event) => {
    if (event.pointerType === 'touch') return;
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY}px`);
  }}>
    <div className="page-vignette" aria-hidden="true"/><div className="cursor-glow" aria-hidden="true"/><div className="ambient-wash wash-purple"/><div className="ambient-wash wash-orange"/>
    <header className="floating-nav glass-panel"><nav className={menuOpen ? 'nav-items nav-items-open' : 'nav-items'}>{nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></header>

    <main id="home">
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-location"><span/> MUMBAI, INDIA <i/> ECS · B.TECH 2028</span>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .8 }}>{profile.name}<span>.</span></motion.h1>
            <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3, duration: .8 }}>I love <em className="engineering-word" aria-label="engineering"><span className="engineering-blocks" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></span>{Array.from('engineering').map((letter, index) => <span className="engineering-letter" style={{ animationDelay: `${.55 + index * .055}s` }} key={`${letter}-${index}`}>{letter}</span>)}</em> <em>automation.</em></motion.h2>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45, duration: .7 }}>Backend engineering, intelligent workflows, and systems that turn ideas into working products.</motion.p>
            <motion.div className="hero-social" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .62 }}><SocialLinks/><span className="social-caption">OPEN TO OPPORTUNITIES</span></motion.div>
          </div>
          <motion.div className="hero-portrait" initial={{ opacity: 0, x: 18, scale: .98 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: .25, duration: .9 }}><div className="portrait-backplate"/><div className="portrait-ring ring-purple"/><div className="portrait-ring ring-orange"/><img src={profile.photo} alt="Portrait of Briva Puri"/></motion.div>
          <div className="hero-stack glass-panel"><span className="stack-label">CORE STACK</span><div><b>Python</b><i/><b>FastAPI</b><i/><b>Java</b><i/><b>PostgreSQL</b><i/><b>Redis</b></div></div>
          <ActivityWidget/>
          <a className="hero-scroll" href="#builds"><span>SCROLL</span><ArrowDown size={15}/></a>
        </div>
      </section>

      <section id="builds" className="builds-section content-wrap">
        <div className="section-heading"><h2>Things taking <em>shape.</em></h2><p>Systems, workflows and ideas in progress.</p></div>
        <div className="project-grid">{projects.map((project, index) => <motion.article key={project.id} className={`project-card glass-panel project-${project.id}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6, delay: index * .08 }}>
          <div className="project-art-wrap"><ProjectArtwork id={project.id}/><span className="project-state"><i/>{project.status}</span></div>
          <div className="project-info"><div className="project-heading"><div><span className="project-type">{project.id === 'archer' ? 'BACKEND / AI' : project.id === 'eigen' ? 'BUSINESS AUTOMATION' : 'AI ORCHESTRATION'}</span><h3>{project.name}</h3></div><button onClick={() => setSelected(project)} aria-label={`View ${project.name} details`}><ArrowUpRight/></button></div><h4>{project.subtitle}</h4><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        </motion.article>)}</div>
      </section>

      <section id="toolkit" className="toolkit-section content-wrap">
        <div className="section-heading toolkit-heading"><h2>Engineering, in <em>layers.</em></h2></div>
        <div className="toolkit-stagger">
          <motion.article className="toolkit-card glass-panel toolkit-left" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><div className="toolkit-card-head"><span className="toolkit-symbol symbol-purple"><Code2/></span><div><h3>Backend & Frontend</h3><p>Application logic · APIs · interfaces</p></div></div><div className="toolkit-items"><span>Python</span><span>FastAPI</span><span>REST APIs</span><span>Pydantic</span><span>Uvicorn</span><span>Java</span><span>JavaScript</span><span>TypeScript</span><span>React</span><span>JWT Auth</span><span>Password hashing</span></div><div className="toolkit-card-foot"><Terminal/><span>BUILDING THE APPLICATION LAYER</span></div></motion.article>
          <motion.article className="toolkit-card glass-panel toolkit-right" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><div className="toolkit-card-head"><span className="toolkit-symbol symbol-orange"><Database/></span><div><h3>Infrastructure & Storage</h3><p>Data · deployment · reliability</p></div></div><div className="toolkit-items"><span>PostgreSQL</span><span>MySQL</span><span>Redis</span><span>Vector search</span><span>Git & GitHub</span><span>Docker</span><span>Linux</span><span>Cloud fundamentals</span><span>CI/CD</span></div><div className="toolkit-card-foot"><Cloud/><span>CONNECTING THE SYSTEMS</span></div></motion.article>
          <motion.article className="toolkit-card glass-panel toolkit-left toolkit-ai" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><div className="toolkit-card-head"><span className="toolkit-symbol symbol-lavender"><Sparkles/></span><div><h3>AI Integration</h3><p>Retrieval · reasoning · orchestration</p></div></div><div className="toolkit-items"><span>RAG</span><span>Sentence Transformers</span><span>Semantic search</span><span>LLM APIs</span><span>Automated workflows</span><span>Tool calling</span><span>Workflow orchestration</span></div><div className="toolkit-card-foot"><Network/><span>ADDING INTELLIGENCE TO WORKFLOWS</span></div></motion.article>
        </div>
      </section>

      <footer className="about-footer content-wrap"><div className="about-photo"><img src={profile.photo} alt="Briva Puri"/></div><div className="about-copy"><span className="section-kicker">A LITTLE ABOUT ME</span><h2>Briva Puri<span>.</span></h2><p>{profile.about}</p><div className="about-meta"><span><b>ECS</b> · B.Tech 2028</span><span><b>{profile.location}</b></span><span>{profile.college}</span></div><div className="footer-social"><SocialLinks compact/></div></div><span className="footer-note">BUILT WITH CURIOSITY & INTENTION · 2026</span></footer>
    </main>

    <PenguinDock/>
    <AnimatePresence>{intro && <LaptopIntro onFinish={finishIntro}/>}</AnimatePresence>
    <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)}/>}</AnimatePresence>
  </div>;
}

export default App;
