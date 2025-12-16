import { useState } from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  const [hoveredLink, setHoveredLink] = useState(null)

  const links = [
    { 
      id: 'email',
      href: 'mailto:Aviv0140@gmail.com', 
      label: 'Email',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      )
    },
    { 
      id: 'phone',
      href: 'tel:+16462018458', 
      label: 'Phone',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
        </svg>
      )
    },
    { 
      id: 'linkedin',
      href: 'https://www.linkedin.com/in/aviv-dagan/', 
      label: 'LinkedIn',
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.backgroundPattern}></div>
      
      <div className="container">
        <div className={styles.content}>
          <div className={styles.branding}>
            <span className={styles.name}>Aviv Dagan</span>
            <span className={styles.title}>Sales Development Leader</span>
          </div>
          
          <div className={styles.links}>
            {links.map((link) => (
              <a 
                key={link.id}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`${styles.link} ${hoveredLink === link.id ? styles.linkActive : ''}`}
                onMouseEnter={() => setHoveredLink(link.id)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <span className={styles.iconWrapper}>{link.icon}</span>
                <span className={styles.linkLabel}>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
        
        <div className={styles.copyright}>
          <span>&copy; {new Date().getFullYear()} Aviv Dagan. Built with passion for sales excellence.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
