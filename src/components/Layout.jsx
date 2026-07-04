import { NavLink, Outlet } from 'react-router'
import { useLikesStore } from '../store/likesStore.js'
import './Layout.css'

// Общий каркас страниц: шапка с меню + <Outlet /> —
// это то же самое, что <router-view /> во Vue.
function Layout() {
  // Селектор берёт из store только нужное — компонент
  // перерисуется лишь при изменении likedIds.
  const likesCount = useLikesStore((state) => state.likedIds.length)

  return (
    <>
      <header className="nav">
        <nav className="nav-links">
          {/* NavLink — аналог <router-link>: сам ставит класс active */}
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/about">О проекте</NavLink>
        </nav>
        <span className="nav-likes" title="Всего лайков">
          ♥ {likesCount}
        </span>
      </header>

      <Outlet />
    </>
  )
}

export default Layout
