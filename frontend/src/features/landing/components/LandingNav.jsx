import { Link } from 'react-router-dom'
import { StoreNavChrome } from '../../../widgets/storeChrome/StoreNavChrome'
import { MobileNavDrawer } from '../../../widgets/storeChrome/MobileNavDrawer'

const NAV_LINKS = [
  { to: '/catalog', label: 'Каталог', external: false },
  { to: '/catalog#sale', label: 'Акции', external: false },
  { hash: 'delivery', label: 'Доставка и оплата' },
  { hash: 'about', label: 'О нас' },
  { hash: 'packaging', label: 'Упаковка' },
  { hash: 'recipes', label: 'Рецепты' },
  { hash: 'contacts', label: 'Контакты' },
]

/**
 * @param {{
 *   chrome: ReturnType<import('../../../app/storeChrome/useStoreChrome').useStoreChrome>,
 *   onOpenAuth: () => void,
 * }} props
 */
export function LandingNav({ chrome, onOpenAuth }) {
  const closeMenu = () => chrome.setMenuOpen(false)

  return (
    <header className="nav wrap">
      <div className="nav-bar">
        <button className="logo" type="button" onClick={() => chrome.scrollToId('welcome')} aria-label="Деликат + — на главную">
          <img className="logo-img" src="/assets/logo/logo.svg" alt="Деликат +" />
        </button>
        <nav className="nav-links" aria-label="Разделы">
          {NAV_LINKS.map((item) =>
            item.hash ? (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                onClick={(e) => {
                  e.preventDefault()
                  chrome.scrollToId(item.hash)
                }}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <StoreNavChrome chrome={chrome} onOpenAuth={onOpenAuth} />
      </div>
      <MobileNavDrawer open={chrome.menuOpen} onClose={closeMenu} glass>
        {NAV_LINKS.map((item) =>
          item.hash ? (
            <a
              key={`m-${item.hash}`}
              href={`#${item.hash}`}
              onClick={(e) => {
                e.preventDefault()
                closeMenu()
                chrome.scrollToId(item.hash)
              }}
            >
              {item.label}
            </a>
          ) : (
            <Link key={`m-${item.to}`} to={item.to} onClick={closeMenu}>
              {item.label}
            </Link>
          ),
        )}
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
