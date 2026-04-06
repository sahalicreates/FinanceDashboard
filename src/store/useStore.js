import { create } from "zustand";

export const useStore = create((set) => ({
  role: "viewer",
  darkMode: false,

  transactions: [
    { id: 1, date: "2026-04-01", category: "Salary", amount: 5000, type: "income" },
    { id: 2, date: "2026-04-02", category: "Food", amount: 1200, type: "expense" }
  ],

  setRole: (role) => set({ role }),

  toggleDark: () => set((s) => ({ darkMode: !s.darkMode })),

  addTransaction: (t) =>
    set((s) => ({
      transactions: [...s.transactions, { ...t, id: Date.now() }]
    })),

  deleteTransaction: (id) =>
    set((s) => ({
      transactions: s.transactions.filter(t => t.id !== id)
    }))
}));