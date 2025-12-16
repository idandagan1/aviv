import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Experience.module.css'

const experiences = [
  {
    title: 'Head of Sales Development',
    company: 'Onfire.ai',
    type: 'AI Saas Platform',
    period: 'Jun 2024 - Present',
    achievements: [
      'Generated $14.4M yearly pipeline by building an BDR team from zero to 4 reps in 8 weeks with zero marketing spend, powered by building multi-channel outbound playbooks and pure prospecting execution.',
      "Built Onfire.ai's outbound engine, scaling to 40+ Opps/month and driving ARR from $500K to $3M in 15 months.",
      'Optimized Clay and Outreach enrichment workflows and launched multi-channel sequences, achieving a 4.3% cold call connect rate across 50K dials.',
      'Orchestrated strategies across 5 industry events, capturing 1,200+ leads and converting 28% to qualified Opps.',
      'Established strategic partner channel program with RevGenius, Sam Nelson, SDR Leaders ecosystem, generating 20% additional pipeline growth.',
      'Deployed AI-driven enrichment and hyper-personalized targeting with Clay + ChatGPT, delivering 75% director+ meeting quality and a 25% response rate increase.',
    ],
  },
  {
    title: 'Head of Sales Development',
    company: 'Thriver.ai',
    type: 'Corporate SaaS platform',
    acquired: true,
    period: 'Mar 2023 - Jun 2024',
    achievements: [
      'Spearheaded East Coast sales development from the ground up, scaling a 3-person BDR team that generated a $4.2M annual pipeline through systematic outbound methodology.',
      'Sustained 135%+ quota performance for 15 consecutive months by deploying scalable playbooks and a modern tech stack, cutting ramp time 50% and positioning the company for a successful acquisition.',
    ],
  },
  {
    title: 'Head of Global Sales Development',
    company: 'Hipstory',
    type: 'eCommerce & Blockchain Platform',
    period: 'Feb 2020 - Mar 2023',
    achievements: [
      'Built global sales development function scaling revenue from $350K to $4.5M post-COVID, delivering 12.8x growth through systematic outbound strategy and enterprise partnerships.',
      'Secured marquee partnerships with Microsoft, Forbes, WeWork, Meena Harris, and Axiom, achieving 650% quota attainment in 2021.',
    ],
  },
  {
    title: 'Founder & BD Lead',
    company: 'M-Fest',
    type: 'Live music Festival',
    acquired: true,
    period: 'May 2011 - Jan 2019',
    achievements: [
      'Founded and scaled live events business from concept to acquisition, building complete sales development operation generating $700K annual revenue across 8-year growth trajectory.',
      'Developed enterprise partnership sales strategy securing major brand sponsors including Coca-Cola, Heineken, and Sol Republic through strategic B2B outreach and relationship management.',
    ],
  },
]

const ExperienceCard = ({ exp, index }) => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 })

  return (
    <article 
      ref={ref}
      className={`${styles.experienceCard} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={styles.timeline}>
        <div className={styles.timelineDot}></div>
        <div className={styles.timelineLine}></div>
      </div>
      
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <h3 className={styles.jobTitle}>{exp.title}</h3>
            <div className={styles.companyInfo}>
              <span className={styles.company}>{exp.company}</span>
              {exp.acquired && <span className={styles.acquiredBadge}>Acquired</span>}
              <span className={styles.separator}>|</span>
              <span className={styles.type}>{exp.type}</span>
            </div>
          </div>
          <span className={styles.period}>{exp.period}</span>
        </div>
        
        <ul className={styles.achievements}>
          {exp.achievements.map((achievement, i) => (
            <li key={i} className={styles.achievement}>
              <span className={styles.bullet}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

const Experience = () => {
  const [titleRef, titleVisible] = useScrollReveal()

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title ${styles.sectionTitle} ${titleVisible ? styles.titleVisible : ''}`}
        >
          Professional Experience
        </h2>
        
        <div className={styles.experienceList}>
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
