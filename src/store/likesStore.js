import { create } from 'zustand'

// Аналог Pinia-store. В Zustand store — это хук, созданный через create().
// set() обновляет состояние (как патч в Pinia), обычные функции — это actions.
export const useLikesStore = create((set) => ({
  // state: массив id лайкнутых карточек
  likedIds: [],

  // action: добавить/убрать лайк
  toggleLike: (id) =>
    set((state) => ({
      likedIds: state.likedIds.includes(id)
        ? state.likedIds.filter((likedId) => likedId !== id)
        : [...state.likedIds, id],
    })),
}))
