import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (food) => {
        set((state) => {
          const existing = state.items.find((i) => i.id === food.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === food.id ? { ...i, qty: i.qty + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { ...food, qty: 1 }] };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },

      incrementItem: (id) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: i.qty + 1 } : i
          ),
        }));
      },

      decrementItem: (id) => {
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (item && item.qty <= 1) {
            return { items: state.items.filter((i) => i.id !== id) };
          }
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, qty: i.qty - 1 } : i
            ),
          };
        });
      },

      clearCart: () => set({ items: [] }),

      getItemQty: (id) => {
        const item = get().items.find((i) => i.id === id);
        return item ? item.qty : 0;
      },

      getTotalItems: () => get().items.reduce((sum, i) => sum + i.qty, 0),

      getTotalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    { name: 'rayhon-cart' }
  )
);
