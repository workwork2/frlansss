import Header from '@/components/Header/Header'
import styles from './page.module.scss'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={`${styles.hero} `}>
          <h1 className="h1">Ваш одностраничный сайт</h1>
          <p>Готов к наполнению и расширению.</p>
        </section>
        <div className="">{/* Здесь будет остальной контент страницы */}</div>
      </main>
    </>
  )
}
