'use client'
import Image from 'next/image'
import Link from 'next/link'
import styles from './FullScreenMobileMenu.module.scss'
import clsx from 'clsx'

// Типы для пропсов компонента
interface FullScreenMobileMenuProps {
  isOpen: boolean // Состояние: открыто или закрыто
  closeMenu: () => void // Функция для закрытия меню
}

const FullScreenMobileMenu: React.FC<FullScreenMobileMenuProps> = ({
  isOpen,
  closeMenu,
}) => {
  return (
    // Управляем видимостью через класс .open, который добавляется, когда isOpen === true
    <div className={clsx(styles.menuOverlay, isOpen && styles.open)}>
      <div className={styles.menuContent}>
        {/* Верхний блок: логотип и кнопка закрытия */}
        <div className={styles.topBar}>
          <Link href={'/'} onClick={closeMenu}>
            <Image
              src="/burger_logo.svg" // Белая версия логотипа для темного фона
              alt="WebHub Logo"
              width={106}
              height={30}
            />
          </Link>
          <button
            className={styles.closeButton}
            onClick={closeMenu}
            aria-label="Закрыть меню"
          >
            <Image
              src="/close_burrger_button.svg"
              alt="Закрыть"
              width={28}
              height={28}
            />
          </button>
        </div>

        {/* Навигация */}
        <nav className={styles.navigation}>
          <ul>
            <li>
              {/* Закрываем меню при клике на любую ссылку */}
              <Link href="/#портфолио" onClick={closeMenu}>
                <span className={styles.arrow}>►</span> портфолио
              </Link>
            </li>
            <li>
              <Link href="/#услуги" onClick={closeMenu}>
                <span className={styles.arrow}>►</span> услуги
              </Link>
            </li>
          </ul>
        </nav>

        {/* Нижний блок: кнопка "Связаться" и соцсети */}
        <div className={styles.contactBlock}>
          <Link
            href="/#связаться"
            className={styles.contactButton}
            onClick={closeMenu}
          >
            СВЯЗАТЬСЯ
          </Link>
          <div className={styles.socials}>
            <Link
              href="https://t.me/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/tg.svg" alt="Telegram" width={40} height={40} />
            </Link>
            <Link
              href="https://wa.me/yournumber"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/whatsapp.svg"
                alt="WhatsApp"
                width={40}
                height={40}
              />
            </Link>
          </div>
        </div>

        {/* Футер меню */}
        <footer className={styles.footer}>
          <p>© WebHub - 2025г.</p>
        </footer>
      </div>
    </div>
  )
}

export default FullScreenMobileMenu
