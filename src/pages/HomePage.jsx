import Card from '../components/Card.jsx'
import './HomePage.css'

// Данные карточек храним в обычном массиве —
// так их легко добавлять, удалять и редактировать.
const cards = [
  {
    id: 1,
    icon: '⚛️',
    title: 'Компоненты',
    description:
      'Интерфейс в React собирается из компонентов — маленьких переиспользуемых кусочков UI.',
  },
  {
    id: 2,
    icon: '📦',
    title: 'Props',
    description:
      'Props — это данные, которые родительский компонент передаёт дочернему. Как аргументы функции.',
  },
  {
    id: 3,
    icon: '🔄',
    title: 'Состояние',
    description:
      'useState хранит данные, которые меняются. Когда состояние обновляется, React перерисовывает компонент.',
  },
  {
    id: 4,
    icon: '🗂️',
    title: 'Списки',
    description:
      'Массивы данных превращаются в разметку через map. Каждому элементу нужен уникальный key.',
  },
]

function HomePage() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Мой первый React-проект 🚀</h1>
        <p>Четыре карточки — четыре базовых концепции React</p>
      </header>

      <section className="cards-grid">
        {/* Spread-оператор передаёт все поля объекта как отдельные props */}
        {cards.map((card) => (
          <Card key={card.id} {...card} />
        ))}
      </section>
    </main>
  )
}

export default HomePage
