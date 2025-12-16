import { useState, useEffect } from 'react'
import styles from './Navigation.module.css'

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      
      setScrolled(scrollTop > 50)
      setProgress(scrollPercent)

      // Determine active section
      const sections = ['experience', 'education', 'community']
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element && window.scrollY >= element.offsetTop - 200) {
          setActiveSection(section)
          break
        }
      }
      if (window.scrollY < 300) setActiveSection('')
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.progressBar} style={{ width: `${progress}%` }} />
      <div className={styles.container}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={styles.logo}>
          AD
        </button>
        <div className={styles.links}>
          <button 
            onClick={() => scrollToSection('experience')}
            className={`${styles.link} ${activeSection === 'experience' ? styles.active : ''}`}
          >
            Experience
          </button>
          <button 
            onClick={() => scrollToSection('education')}
            className={`${styles.link} ${activeSection === 'education' ? styles.active : ''}`}
          >
            Education
          </button>
          <button 
            onClick={() => scrollToSection('community')}
            className={`${styles.link} ${activeSection === 'community' ? styles.active : ''}`}
          >
            Community
          </button>
          <a 
            href="https://www.linkedin.com/in/aviv-dagan/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

