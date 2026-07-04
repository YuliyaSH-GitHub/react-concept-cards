# React Concept Cards

Учебный проект для знакомства с экосистемой React: главная страница с карточками базовых концепций (компоненты, props, состояние, списки) и страница «О проекте».

## Стек

- **React 19** + **Vite 8** — основа и сборка
- **React Router 8** — маршрутизация (страницы `/` и `/about`, общий layout с `<Outlet />`)
- **Zustand** — глобальное состояние (лайки карточек, счётчик в шапке)
- **Tailwind CSS 4** + **shadcn/ui** — стили и готовые компоненты
- Светлая и тёмная темы — автоматически по системной настройке

## Запуск

```bash
npm install
npm run dev      # дев-сервер на http://localhost:5173
npm run build    # продакшен-сборка в dist/
npm run lint     # проверка кода (oxlint)
```

## Структура

```
src/
├── main.jsx            # точка входа, BrowserRouter
├── App.jsx             # таблица маршрутов
├── components/
│   ├── Layout.jsx      # шапка с навигацией + <Outlet />
│   ├── Card.jsx        # карточка концепции
│   └── ui/             # компоненты shadcn/ui
├── pages/
│   ├── HomePage.jsx    # главная: сетка карточек
│   └── AboutPage.jsx   # о проекте
├── store/
│   └── likesStore.js   # Zustand-store лайков
└── index.css           # Tailwind, тема, общие стили
```
