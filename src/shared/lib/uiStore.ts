"use client";

import { create } from "zustand";

// Небольшой UI-стор для глобального состояния интерфейса,
// которым делятся независимые виджеты (напр. открытие корзины),
// не нарушая правило FSD «виджет не импортирует виджет».

interface UiState {
  // Открыта ли панель корзины.
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  toggleCart: () => set((s) => ({ cartOpen: !s.cartOpen })),
}));
