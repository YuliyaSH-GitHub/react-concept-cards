import { useLikesStore } from '../store/likesStore.js'
import './Card.css'

// Лайк теперь живёт в глобальном store (Zustand), а не в useState:
// он не сбрасывается при переходе на другую страницу,
// и его видят другие компоненты (счётчик в шапке).
function Card({ id, icon, title, description }) {
  const liked = useLikesStore((state) => state.likedIds.includes(id))
  const toggleLike = useLikesStore((state) => state.toggleLike)

  return (
    <article className="card">
      <div className="card-icon">{icon}</div>
      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
      <button
        type="button"
        className={liked ? 'card-like liked' : 'card-like'}
        onClick={() => toggleLike(id)}
      >
        {liked ? '♥ Нравится' : '♡ Нравится'}
      </button>
    </article>
  )
}

export default Card
