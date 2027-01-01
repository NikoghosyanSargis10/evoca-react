import { create } from 'zustand';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const useBankStore = create((set, get) => ({
  loans: [],
  cards: [],
  deposits: [],
  news: [],
  ecoCards: [],
  bestCards: [],
  services: {},
  loading: false,

  fetchHomeData: async () => {
    if (get().news.length > 0 && get().ecoCards.length > 0) return;
    set({ loading: true });
    try {
      const [ecoSnap, bestSnap, newsSnap] = await Promise.all([
        getDocs(collection(db, 'ecoCards')),
        getDocs(collection(db, 'bestCards')),
        getDocs(collection(db, 'news')),
      ]);

      set({
        ecoCards: ecoSnap.docs.map(d => ({ id: d.id, ...d.data() })),
        bestCards: bestSnap.docs.map(d => ({ id: d.id, ...d.data() })),
        news: newsSnap.docs.map(d => ({ id: d.id, ...d.data() })),
        loading: false,
      });
    } catch (error) {
      console.error('Սխալ գլխավոր էջի տվյալները բեռնելիս:', error);
      set({ loading: false });
    }
  },

  fetchLoans: async () => {
    if (get().loans.length > 0) return;
    set({ loading: true });
    const snap = await getDocs(collection(db, 'loans'));
    set({ loans: snap.docs.map(d => ({ id: d.id, ...d.data() })), loading: false });
  },

  fetchCards: async () => {
    if (get().cards.length > 0) return;
    set({ loading: true });
    const snap = await getDocs(collection(db, 'cards'));
    set({ cards: snap.docs.map(d => ({ id: d.id, ...d.data() })), loading: false });
  },

  fetchDeposits: async () => {
    if (get().deposits.length > 0) return;
    set({ loading: true });
    const snap = await getDocs(collection(db, 'deposits'));
    set({ deposits: snap.docs.map(d => ({ id: d.id, ...d.data() })), loading: false });
  },

  fetchService: async (docName) => {
    if (get().services[docName]) return;
    set({ loading: true });
    const snap = await getDoc(doc(db, 'services', docName));
    if (snap.exists()) {
      set(state => ({
        services: { ...state.services, [docName]: snap.data() },
        loading: false,
      }));
    } else {
      set({ loading: false });
    }
  },
}));
