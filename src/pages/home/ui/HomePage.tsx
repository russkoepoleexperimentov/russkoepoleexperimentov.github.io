import styles from './HomePage.module.css'

const PROJECTS = [
  {
    title: 'Проект 1',
    description: 'Короткое описание проекта: стек, задача и результат.',
    link: '#',
  },
  {
    title: 'Проект 2',
    description: 'Короткое описание проекта: стек, задача и результат.',
    link: '#',
  },
  {
    title: 'Проект 3',
    description: 'Короткое описание проекта: стек, задача и результат.',
    link: '#',
  },
]

export function HomePage() {
  return (
    <div id="top" className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.badge}>Frontend-разработчик</span>
        <h1>
          Привет, я <span className={styles.accent}>разработчик</span>
          <br />
          и это моё портфолио
        </h1>
        <p className={styles.lead}>
          Собираю интерфейсы на React и TypeScript. Здесь появятся мои проекты,
          опыт и способы связаться со мной.
        </p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primary}>
            Смотреть проекты
          </a>
          <a href="#contacts" className={styles.secondary}>
            Связаться
          </a>
        </div>
      </section>

      <section id="about" className={styles.section}>
        <h2>Обо мне</h2>
        <p>
          Здесь будет короткий рассказ о себе: чем занимаюсь, какой стек
          использую и что мне интересно в разработке.
        </p>
      </section>

      <section id="projects" className={styles.section}>
        <h2>Проекты</h2>
        <ul className={styles.projects}>
          {PROJECTS.map(({ title, description, link }) => (
            <li key={title} className={styles.card}>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={link}>Подробнее</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="contacts" className={styles.section}>
        <h2>Контакты</h2>
        <p>
          Почта:{' '}
          <a href="mailto:hello@example.com">hello@example.com</a>
        </p>
      </section>
    </div>
  )
}
