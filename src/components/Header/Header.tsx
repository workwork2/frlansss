'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import styles from './Header.module.scss'
import clsx from 'clsx'
import FullScreenMobileMenu from '../FullScreenMobileMenu/FullScreenMobileMenu'

const Header = () => {
  // Состояние для управления видимостью мобильного меню
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

  // Функция для открытия/закрытия меню
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Функция только для закрытия меню (передается дочернему компоненту)
  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <header className={styles.header}>
        <div className={clsx(styles.header__body, 'container')}>
          {/* Логотип */}
          <div className={styles['header__body-inner']}>
            <Link
              href={'/'}
              className={clsx(styles['header__logo'], styles.logo)}
            >
              <Image
                className={styles.logo__image}
                src="/logo.svg" // Цветной логотип для светлого хедера
                alt="WebHub Logo"
                width={370}
                height={110}
                priority
              />
            </Link>
          </div>

          {/* Навигация для ДЕСКТОПА (скрывается на мобильных) */}
          <nav className={styles.header__menu}>
            <ul className={styles['header__menu-list']}>
              <li className={styles['header__menu-item']}>
                <Link
                  className={styles['header__menu-link']}
                  href="/#портфолио"
                >
                  ПОРТФОЛИО
                </Link>
              </li>

              <li className={styles['header__menu-item']}>
                <Link className={styles['header__menu-link']} href="/#услуги">
                  УСЛУГИ
                </Link>
              </li>

              <li className={styles['header__menu-item']}>
                <Link
                  href="/#связаться"
                  className={clsx(
                    styles['header__menu-link'],
                    styles.contactButton
                  )}
                >
                  СВЯЗАТЬСЯ
                </Link>
              </li>
            </ul>
          </nav>

          {/* Кнопка-бургер для МОБИЛЬНЫХ (видима только на мобильных) */}
          <button
            className={styles.burgerButton}
            onClick={toggleMenu}
            aria-label="Открыть меню"
          >
            <Image src="/burger.svg" alt="Меню" width={30} height={20} />
          </button>
        </div>
      </header>

      {/* Рендерим мобильное меню и передаем ему состояние и функцию для закрытия */}
      <FullScreenMobileMenu isOpen={isMenuOpen} closeMenu={closeMenu} />
    </>
  )
}

export default Header
