import { Link } from 'react-router-dom'
import styles from './Header.module.css'

const NAV_LINKS = [
  { href: '#about', label: 'Обо мне' },
  { href: '#projects', label: 'Проекты' },
  { href: '#contacts', label: 'Контакты' },
]

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          Портфолио
        </Link>
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={styles.link}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
