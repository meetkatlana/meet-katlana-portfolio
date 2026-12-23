import React from 'react';
import { createRoot } from 'react-dom/client';
import { setup } from './ui.js';
import './style.css';
const certificate = document.querySelector<HTMLAnchorElement>('#embedded-pdf')?.href || './Certificate.pdf';
const github = 'https://github.com/meetkatlana';
const resume = '/Meet_Katlana_Resume.pdf';
const email = 'meetkatlana7@gmail.com';
const profiles = [
    ['GitHub', github, 'Source code, backend projects and open-source work.'],
    ['LinkedIn', 'https://www.linkedin.com/in/meet-katlana-a3b808330/', 'Academic background, internship experience and updates.'],
    ['LeetCode', 'https://leetcode.com/u/meetkatlana28/', 'Data structures, algorithms and daily problem solving.']
];
const skills = [
    ['Languages', 'Java|Python|C++|C|JavaScript|SQL'],
    ['Backend and Web', 'Spring Boot|REST APIs|JDBC|Servlet|React|HTML|CSS'],
    ['Databases', 'PostgreSQL|MySQL'],
    ['AI and Deployment', 'Generative AI integration|Vercel|Render|Neon PostgreSQL'],
    ['Tools', 'Git|GitHub|Postman|IntelliJ IDEA|VS Code'],
    ['Core CS', 'Data Structures and Algorithms|Object-Oriented Programming|DBMS']
];
function Tags({ items }: {
    items: string;
}) {
    return <div className="tags">{items.split('|').map(t => <span key={t}>{t}</span>)}</div>;
}
function Home() {
    return <section id="home"><div className="wrap hero">
 <div><strong>Mandsaur, India</strong><h1>Meet Katlana</h1><h3>CSE Student · Java & Backend Development</h3>
 <p>Building backend applications with Java, exploring Spring Boot, and integrating AI into real-world projects.npm run build</p>

 <div className="buttons"><a className="primary" href="#projects">View Projects ↘</a><a href="#contact">Contact Me</a><a href={resume} download="Meet_Katlana_Resume.pdf">↓　Resume PDF</a></div>
 <div className="social">{profiles.map(([name, url]) => <a key={name} href={url}>{name} ↗</a>)}</div></div>
 <aside><b>At a glance</b>{[['Location', 'Mandsaur, India'], ['Focus', 'Java and backend development'], ['Education', 'B.Tech CSE, 2028'], ['Currently learning', 'Spring Boot, DSA, AI integration']].map(([k, v]) => <div key={k}><small>{k}</small>{v}</div>)}</aside>
 </div></section>;
}
function Projects() {
    return <section id="projects"><div className="wrap"><h2>Projects</h2><p>Selected projects in full-stack development and Core Java.</p>
 <article><div className="row"><div><strong>Featured Project</strong><h2>StudyWise</h2>AI-Powered Placement Preparation Platform</div>
 <div className="buttons"><a href={github + '/StudyWise'}>GitHub ↗</a><a className="primary" href="https://study-wise-nu.vercel.app/">Live Demo ↗</a></div></div>
 <p>A full-stack platform that helps students prepare for placements with quizzes, analytics, learning resources and an AI coach.</p>
 <ul className="two"><li>Choose a subject, difficulty level and question count.</li><li>Track quiz performance over time.</li><li>Get personalized explanations from the AI coach.</li><li>Hosted on Vercel and Render with Neon PostgreSQL.</li></ul>
 <Tags items="React|Node.js|PostgreSQL|REST APIs|Generative AI|Vercel|Render|Neon PostgreSQL"/></article>
 <article className="java"><div className="row"><h3>Core Java Projects</h3><div className="buttons"><a href={github + '/Java_Projects'}>GitHub ↗</a></div></div>
 <p>Four console applications built from scratch while learning Core Java. Each keeps the application logic separate from the menu.</p>
 <ul><li>Student Management System — add, search, update and delete records with duplicate ID checks.</li><li>Bank Management System — deposits, withdrawals and transfers with a custom InsufficientBalanceException.</li><li>Library Management System — issue and return books using a HashMap and an enum for book status.</li><li>PizzaShop — pizza ordering and billing using inheritance.</li></ul>
 <Tags items="Java|OOP|Collections (ArrayList, HashMap)|Exception Handling|Inheritance|Encapsulation"/></article>
 </div></section>;
}
function App() {
    React.useEffect(setup, []);
    return <>
 <main><Home />
 <section id="experience"><div className="wrap split"><div><h2>Experience</h2>Internship and project experience.</div>
 <div className="timeline"><div className="row"><h3>Infosys Springboard</h3><small>June 28 – August 30, 2026</small></div><strong>Internship 7.0 (B1)</strong>
 <p>Workforce Knowledge Intelligence Platform for Skill Gap and Learning Optimization</p><ul><li>Completed the required assignment on skill gap analysis.</li><li>Worked with Java, Spring Boot, REST APIs and PostgreSQL on employee skills and competency data.</li></ul><Tags items="Java|Spring Boot|REST APIs|PostgreSQL"/><div className="buttons"><a className="primary" href={certificate} target="_blank" rel="noopener noreferrer">View Certificate ↗</a><a href={certificate} download="Meet-Katlana-Springboard.pdf">Download PDF</a></div></div></div></section>
 <Projects />
 <section id="skills"><div className="wrap"><h2>Technical Skills</h2>Languages, frameworks, databases and fundamentals I’ve used in coursework, personal projects and the Infosys Springboard program.
 <div className="grid">{skills.map(([title, list]) => <div key={title}><b>{title}</b><Tags items={list}/></div>)}</div>
 </div></section>
 <section id="about"><div className="wrap split"><div><h2>About Me</h2></div><div>
 <p>I like understanding software from the inside out.</p>
 <p>Whether it's organizing data, writing application logic, or connecting different parts of a system, I enjoy figuring out how everything works together. My primary focus is Java and backend development, and I'm also interested in exploring how AI can be integrated into practical applications.</p>
 <p>As a Computer Science Engineering student, I've gained hands-on experience building Core Java applications, developing full-stack projects, and working with Spring Boot. I believe the best way to understand a technology is to build something with it.</p>
 <div className="education"><strong>Education</strong><div className="row"><div><h3>Mandsaur University, India</h3>B.Tech, Computer Science Engineering</div><small>August 2024 – May 2028<br />CGPA 8.2</small></div></div></div></div></section>
 <section id="achievements"><div className="wrap split"><div><h2>Achievements</h2>Recognition from engineering competitions.</div><aside className="award"><small>IIT Delhi Blueprint 6.0 · E-Cell, IIT Delhi · January 2026 · Final round, Jaipur</small><h3>Top 8 – Sustainability, Energy and Environment Track</h3><p>My teammate and I built ScopeGuard as Team NoRealSolutions. Our simulator estimates how a proposed engineering change affects cost, deadlines, risk and dependencies.</p><ul><li>We illustrated these trade-offs using case studies from the Arjun, Tejas and Kaveri programs.</li><li>We presented our solution to the judges in Jaipur.</li></ul></aside></div></section>
 <section><div className="wrap"><h2>Coding Profiles</h2><div className="grid">{profiles.map(([name, url, desc]) => <a key={name} href={url}><b>{name} ↗</b><small>{url.split('/').filter(Boolean).pop()}</small>{desc}</a>)}</div></div></section>
 <section id="contact"><div className="wrap contact"><div><h2>Let’s Connect</h2>I'm open to backend and software engineering internships where I can contribute to meaningful projects and learn from experienced developers.
 <div className="buttons"><a className="primary" href={'mailto:' + email}>Send an Email</a><button id="copy" aria-live="polite">Copy Email</button></div></div>
 <div>{[['Email', 'mailto:' + email, email], ['Location', '', 'Mandsaur, India'], ['LinkedIn', profiles[1][1], 'Meet Katlana ↗'], ['GitHub', github, 'github.com/meetkatlana ↗']].map(([k, url, v]) => <div className="row" key={k}>{k}{url ? <a href={url}>{v}</a> : <b>{v}</b>}</div>)}</div></div></section>
 </main><footer className="wrap row">© 2026 Meet Katlana. All rights reserved.<div><a href={resume} download="Meet_Katlana_Resume.pdf">Resume</a>　<a href="#home">Back to top ↑</a></div></footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);
