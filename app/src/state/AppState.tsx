import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Unit } from '../data/projects';

export interface UploadedProject {
  name: string;
  area: string;
  city: string;
  bhk: string;
  price: number;
  units: number;
  rera: string;
  reraStatus: 'verified' | 'manual_review';
}

interface AppState {
  city: string;
  setCity: (c: string) => void;
  savedIds: string[];
  toggleSave: (id: string) => void;
  detailId: string;
  setDetailId: (id: string) => void;
  selectedUnit: Unit | null;
  setSelectedUnit: (u: Unit | null) => void;
  compareIds: [string, string];
  uploads: UploadedProject[];
  addUpload: (p: UploadedProject) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [city, setCity] = useState('Mumbai');
  const [savedIds, setSavedIds] = useState<string[]>(['p3', 'p5']);
  const [detailId, setDetailId] = useState('p1');
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>({
    num: 1203, floor: 12, col: 'C', st: 'available', price: 18900000,
  });

  const [uploads, setUploads] = useState<UploadedProject[]>([]);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const addUpload = useCallback((p: UploadedProject) => {
    setUploads((prev) => [p, ...prev]);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      city, setCity, savedIds, toggleSave, detailId, setDetailId,
      selectedUnit, setSelectedUnit, compareIds: ['p1', 'p5'],
      uploads, addUpload,
    }),
    [city, savedIds, toggleSave, detailId, selectedUnit, uploads, addUpload],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used within AppStateProvider');
  return v;
}
