import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <span className={styles.code}>404</span>
      <h1>Страница не найдена</h1>
      <p>Возможно, страница переехала или адрес введён с ошибкой.</p>
      <Link to="/" className={styles.link}>
        Вернуться на главную
      </Link>
    </section>
  )
}
