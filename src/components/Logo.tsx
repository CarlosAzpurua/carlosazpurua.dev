import styles from './Logo.module.css'

export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className={styles.logo} style={{ fontSize: size * 0.53 }}>
      <img src="/favicon.svg" width={size} height={size} alt="" />
      <span className={styles.word}>Charlie<span className={styles.tech}>Tech</span></span>
    </span>
  )
}
