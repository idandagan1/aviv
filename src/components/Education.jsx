import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Education.module.css'

const Education = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="education" className={`section ${styles.education}`}>
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div 
          ref={ref}
          className={`${styles.educationCard} ${isVisible ? styles.visible : ''}`}
        >
          <div className={styles.content}>
            <div className={styles.degreeInfo}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div>
                <h3 className={styles.degree}>B.A in Business Administration</h3>
                <p className={styles.major}>Major: Marketing</p>
              </div>
            </div>
            
            <div className={styles.schoolInfo}>
              <span className={styles.school}>Reichman University, Israel</span>
              <span className={styles.period}>2017 - 2020</span>
            </div>
          </div>
          
          <div className={styles.decorativeLine}></div>
        </div>
      </div>
    </section>
  )
}

export default Education
