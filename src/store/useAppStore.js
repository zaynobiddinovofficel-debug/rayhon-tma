import { create } from 'zustand';
import i18n from '../i18n';

export const useAppStore = create((set) => ({
  language: localStorage.getItem('rayhon_lang') || 'uz',
  activeTab: 'menu',
  orderResult: null,

  setLanguage: (lang) => {
    localStorage.setItem('rayhon_lang', lang);
    i18n.changeLanguage(lang);
    set({ language: lang });
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  setOrderResult: (result) => set({ orderResult: result }),
}));
