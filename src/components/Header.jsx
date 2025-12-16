import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const TypeWriter = ({ text, delay = 100 }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, delay)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, delay, text])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <span>
      {displayText}
      <span className={styles.cursor} style={{ opacity: showCursor ? 1 : 0 }}>|</span>
    </span>
  )
}

const Header = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <header className={styles.header}>
      <div className={styles.backgroundOrbs}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.orb3}></div>
      </div>
      
      <div className="container">
        <div className={`${styles.heroCard} ${isLoaded ? styles.loaded : ''}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.name}>
              <TypeWriter text="Aviv Dagan" delay={120} />
            </h1>
            
            <div className={styles.contactRow}>
              <a href="mailto:Aviv0140@gmail.com" className={styles.contactItem}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>Aviv0140@gmail.com</span>
              </a>
              <a href="tel:+16462018458" className={styles.contactItem}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                <span>+1 (646)-201-8458</span>
              </a>
              <span className={styles.contactItem}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>New York, NY</span>
              </span>
              <a 
                href="https://www.linkedin.com/in/aviv-dagan/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.contactItem}
              >
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
            
            <div className={styles.objectiveSection}>
              <h2 className={styles.objectiveTitle}>Objective</h2>
              <p className={styles.objectiveText}>
                Seeking a <strong>Sales Development Leadership</strong> role to leverage 6 years of B2B expertise 
                in building and scaling 4x high-performing outbound teams.
              </p>
            </div>

            <div className={styles.statsRow}>
              <StatCard value="$14.4M" label="Pipeline Generated" delay={0} />
              <StatCard value="6+" label="Years B2B Experience" delay={100} />
              <StatCard value="4x" label="Teams Built & Scaled" delay={200} />
              <StatCard value="135%" label="Avg Quota Attainment" delay={300} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

const StatCard = ({ value, label, delay }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 800 + delay)
    return () => clearTimeout(timeout)
  }, [delay])

  return (
    <div className={`${styles.statCard} ${isVisible ? styles.statVisible : ''}`}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

export default Header
