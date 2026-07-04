import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

function AboutPage() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>О проекте</h1>
        <p>Учебный проект для знакомства с экосистемой React</p>
      </header>

      <section className="about-content">
        <p>Что здесь используется и аналоги из мира Vue:</p>
        <ul>
          <li>
            <strong>React Router</strong> — навигация между страницами
            (аналог Vue Router)
          </li>
          <li>
            <strong>Zustand</strong> — глобальное состояние
            (аналог Pinia)
          </li>
          <li>
            <strong>Vite</strong> — сборщик, тот же, что и во Vue
          </li>
          <li>
            <strong>shadcn/ui + Tailwind</strong> — готовые компоненты
            (аналог PrimeVue / Vuetify, но код компонентов лежит прямо в проекте)
          </li>
        </ul>
        <p>
          Поставьте лайк карточке на главной — счётчик в шапке обновится,
          потому что лайки лежат в общем store, а не внутри карточки.
        </p>
        {/* Кнопки shadcn/ui. asChild рендерит Button как вложенный элемент
            (здесь — Link), сохраняя стили кнопки. */}
        <div className="about-buttons">
          <Button asChild>
            <Link to="/">← Вернуться на главную</Link>
          </Button>
          <Button variant="outline" onClick={() => alert('Это кнопка shadcn/ui!')}>
            Нажми меня
          </Button>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
