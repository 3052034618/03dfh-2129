import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CarSource, CarSourceForm, CarSourceStatus } from '@/types';

interface CarSourceState {
  carSources: CarSource[];
  currentForm: Partial<CarSourceForm>;
  setFormField: <K extends keyof CarSourceForm>(field: K, value: CarSourceForm[K]) => void;
  resetForm: () => void;
  publishCarSource: () => string;
  updateCarSourceStatus: (id: string, status: CarSourceStatus) => void;
  updateCarSourceQuote: (id: string, amount: number, plate: string, remark: string) => void;
  deleteCarSource: (id: string) => void;
  getCarSourceById: (id: string) => CarSource | undefined;
}

const useCarSourceStore = create<CarSourceState>()(
  persist(
    (set, get) => ({
      carSources: [],
      currentForm: {
        isRoundTrip: false,
        acceptedCarTypes: [],
        budgetMin: 100,
        budgetMax: 500,
        playerCount: 6,
      },
      setFormField: (field, value) => set(state => ({
        currentForm: { ...state.currentForm, [field]: value }
      })),
      resetForm: () => set({
        currentForm: {
          isRoundTrip: false,
          acceptedCarTypes: [],
          budgetMin: 100,
          budgetMax: 500,
          playerCount: 6,
        }
      }),
      publishCarSource: () => {
        const form = get().currentForm;
        const newSource: CarSource = {
          id: Date.now().toString(),
          status: 'contacted',
          createdAt: new Date().toISOString(),
          ...form as CarSourceForm,
        };
        set(state => ({
          carSources: [newSource, ...state.carSources]
        }));
        return newSource.id;
      },
      updateCarSourceStatus: (id, status) => set(state => ({
        carSources: state.carSources.map(cs =>
          cs.id === id ? { ...cs, status } : cs
        )
      })),
      updateCarSourceQuote: (id, quoteAmount, driverPlate, driverRemark) => set(state => ({
        carSources: state.carSources.map(cs =>
          cs.id === id ? { ...cs, quoteAmount, driverPlate, driverRemark, status: 'confirmed' } : cs
        )
      })),
      deleteCarSource: (id) => set(state => ({
        carSources: state.carSources.filter(cs => cs.id !== id)
      })),
      getCarSourceById: (id) => get().carSources.find(cs => cs.id === id),
    }),
    { name: 'car-source-storage' }
  )
);

export default useCarSourceStore;
