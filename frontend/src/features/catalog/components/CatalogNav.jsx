import { Link } from 'react-router-dom'
import { StoreNavChrome } from '../../../widgets/storeChrome/StoreNavChrome'
import { MobileNavDrawer } from '../../../widgets/storeChrome/MobileNavDrawer'

/**
 * @param {{
 *   chrome: ReturnType<import('../../../app/storeChrome/useStoreChrome').useStoreChrome>,
 *   onOpenAuth: () => void,
 * }} props
 */
export function CatalogNav({ chrome, onOpenAuth }) {
  const closeMenu = () => chrome.setMenuOpen(false)

  return (
    <header className="nav wrap">
      <div className="nav-bar">
        <Link className="logo" to="/" aria-label="Деликат + — на главную">
          <img className="logo-img" src="/assets/logo/logo.svg" alt="Деликат +" />
        </Link>
        <nav className="nav-links" aria-label="Разделы">
          <Link to="/catalog" aria-current="page">
            Каталог
          </Link>
          <Link to="/catalog#sale">Акции</Link>
          <Link to="/#delivery">Доставка и оплата</Link>
          <Link to="/#about">О нас</Link>
          <Link to="/#recipes">Рецепты</Link>
          <Link to="/#contacts">Контакты</Link>
        </nav>
        <StoreNavChrome chrome={chrome} onOpenAuth={onOpenAuth} cartCountId="cart-count" />
      </div>
      <MobileNavDrawer open={chrome.menuOpen} onClose={closeMenu}>
        <Link to="/catalog" aria-current="page" onClick={closeMenu}>
          Каталог
        </Link>
        <Link to="/catalog#sale" onClick={closeMenu}>
          Акции
        </Link>
        <Link to="/#delivery" onClick={closeMenu}>
          Доставка и оплата
        </Link>
        <Link to="/#about" onClick={closeMenu}>
          О нас
        </Link>
        <Link to="/#recipes" onClick={closeMenu}>
          Рецепты
        </Link>
        <Link to="/#contacts" onClick={closeMenu}>
          Контакты
        </Link>
        <button
          type="button"
          onClick={() => {
            closeMenu()
            chrome.openLayer('address')
          }}
        >
          Адрес доставки
        </button>
      </MobileNavDrawer>
    </header>
  )
}
