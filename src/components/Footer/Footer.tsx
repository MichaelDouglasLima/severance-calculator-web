import styles from './Footer.module.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <p>
        © {currentYear} Severance Calculator. All rights reserved.
      </p>

      <p className={styles.subtitle}>
        Simulação de rescisão e benefícios — valores estimados para fins informativos
      </p>
    </footer>
  )
}

export default Footer