import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Community.module.css'

const communities = [
  {
    name: 'RevGenius',
    url: 'https://www.linkedin.com/company/revgenius/',
    description: 'A thriving community of 83,000+ revenue-generating professionals in sales, marketing, customer success, and RevOps. RevGenius brings together curious revenue professionals collaborating on the future of B2B GTM strategy.',
    memberCount: '83,000+',
    focus: 'Revenue Operations & GTM',
    color: '#6366f1',
  },
  {
    name: 'SDR Leaders',
    url: 'https://www.linkedin.com/company/sdrleader-com/',
    description: 'The premier community for Sales Development Representatives and SDR leaders. A dedicated space for sharing best practices, strategies, and insights to excel in sales development roles.',
    memberCount: '10,000+',
    focus: 'Sales Development',
    color: '#0ea5e9',
  },
]

const CommunityCard = ({ community, index }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <a
      ref={ref}
      href={community.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.communityCard} ${isVisible ? styles.visible : ''}`}
      style={{ 
        transitionDelay: `${index * 150}ms`,
        '--card-color': community.color 
      }}
    >
      <div className={styles.cardGlow}></div>
      
      <div className={styles.cardHeader}>
        <div className={styles.logoWrapper}>
          <div className={styles.logoInner}>
            {community.name === 'RevGenius' ? 'RG' : 'SDR'}
          </div>
        </div>
        <div className={styles.headerInfo}>
          <h3 className={styles.communityName}>{community.name}</h3>
          <span className={styles.focus}>{community.focus}</span>
        </div>
        <div className={styles.arrowWrapper}>
          <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
      
      <p className={styles.description}>{community.description}</p>
      
      <div className={styles.cardFooter}>
        <div className={styles.memberBadge}>
          <div className={styles.memberAvatars}>
            <span className={styles.avatar}></span>
            <span className={styles.avatar}></span>
            <span className={styles.avatar}></span>
          </div>
          <span>{community.memberCount} members</span>
        </div>
        <span className={styles.visitLink}>
          View on LinkedIn
        </span>
      </div>
    </a>
  )
}

const Community = () => {
  const [titleRef, titleVisible] = useScrollReveal()

  return (
    <section id="community" className={`section ${styles.community}`}>
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title ${titleVisible ? styles.titleVisible : ''}`}
        >
          Community Involvement
        </h2>
        
        <div className={styles.grid}>
          {communities.map((community, index) => (
            <CommunityCard key={index} community={community} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Community
