import { notFound } from 'next/navigation';
import Link from 'next/link';
export function generateStaticParams(){return [{lang:'fr'},{lang:'en'}]}
export default async function Portfolio({params}:{params:Promise<{lang:string}>}){
 const {lang}=await params; if(!['fr','en'].includes(lang)) notFound(); const fr=lang==='fr';
 return <main lang={lang} className="shell">
 <header><Link href={'/'+lang} className="brand">CS.</Link><nav><a href="#about">{fr?'Profil':'About'}</a><a href="#work">{fr?'Travaux':'Work'}</a><a href="#contact">Contact</a><Link href={fr?'/en':'/fr'}>{fr?'EN':'FR'}</Link></nav></header>
 <section className="hero"><div><p className="eyebrow">DATA ANALYTICS / SOFTWARE / AI</p><h1>{fr?<>Comprendre.<br/>Analyser.<br/>Construire.</>:<>Understand.<br/>Analyze.<br/>Build.</>}</h1><p className="lead">{fr?'À la croisée des données, de la technologie et du business.':'At the intersection of data, technology and business.'}</p><a className="cta" href="#about">{fr?'Découvrir mon profil':'Explore my profile'}</a></div><div className="portrait"><span>{fr?'Portrait à intégrer':'Portrait coming soon'}</span><strong>CS.</strong></div></section>
 <section id="about"><p className="eyebrow">01 / {fr?'PROFIL':'PROFILE'}</p><h2>{fr?'La rigueur technique au service des décisions métier.':'Technical rigor for business decisions.'}</h2><p>{fr?'Informaticien de formation, je développe mes compétences en analyse de données en m’appuyant sur le développement logiciel et l’intelligence artificielle.':'With a background in IT, I am developing my data analytics skills through software development and artificial intelligence.'}</p><div className="cards">{(fr?['Rigueur','Stratégie','Adaptabilité']:['Rigor','Strategy','Adaptability']).map((s,i)=><article key={s}><small>0{i+1}</small><h3>{s}</h3></article>)}</div></section>
 <section><p className="eyebrow">02 / {fr?'COMPÉTENCES':'SKILLS'}</p><h2>{fr?'Ma boîte à outils':'My toolkit'}</h2><p>SQL · Software Development · AI</p><p>{fr?'En cours d’apprentissage : Excel, Python, Power BI et statistiques.':'Currently learning: Excel, Python, Power BI and statistics.'}</p></section>
 <section id="work"><p className="eyebrow">03 / {fr?'ÉTUDES DE CAS':'CASE STUDIES'}</p><h2>{fr?'Travaux à venir':'Upcoming work'}</h2><p>{fr?'Les études de cas seront publiées au fil de ma formation.':'Case studies will be published as my training progresses.'}</p></section>
 <section><p className="eyebrow">04 / {fr?'FORMATION':'EDUCATION'}</p><h2>Cisco Networking Academy</h2><p>{fr?'Parcours Data Analytics en cours.':'Data Analytics training in progress.'}</p></section>
 <footer id="contact"><h2>Contact</h2><a href="https://github.com/datacamp-cloud">GitHub ↗</a></footer></main>;
}
