import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { initialState } from '../data/demo';
import type { PersonalData, SkillQuestState, UploadedDocument, UserProfile, VerificationStatus } from '../types';

interface AppContextValue {
  state: SkillQuestState;
  updateUser: (user: Partial<UserProfile>) => void;
  login: (user?: Partial<UserProfile>) => void;
  logout: () => void;
  registerSimulation: () => void;
  toggleTask: (taskId: string) => void;
  setAssignmentFile: (file: UploadedDocument | null) => void;
  setWrittenAnswer: (answer: string) => void;
  submitAssignment: () => void;
  updatePersonalData: (data: Partial<PersonalData>) => void;
  setDocument: (key: string, file: UploadedDocument | null) => void;
  submitAdministration: () => void;
  setVerificationStatus: (status: VerificationStatus) => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = 'skillquest-demo-v1';

function readInitialState(): SkillQuestState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...initialState, ...JSON.parse(saved) } as SkillQuestState;
  } catch {
    // Ignore invalid or unavailable browser storage and start with demo defaults.
  }
  return initialState;
}

export function AppProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<SkillQuestState>(readInitialState);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Storage may be disabled. */ }
  }, [state]);

  const value = useMemo<AppContextValue>(() => ({
    state,
    updateUser: (user) => setState((s) => ({ ...s, user: { ...s.user, ...user } })),
    login: (user) => setState((s) => ({ ...s, isLoggedIn: true, user: { ...s.user, ...user } })),
    logout: () => setState((s) => ({ ...s, isLoggedIn: false })),
    registerSimulation: () => setState((s) => ({ ...s, simulationRegistered: true })),
    toggleTask: (taskId) => setState((s) => ({ ...s, completedTasks: s.completedTasks.includes(taskId) ? s.completedTasks.filter((id) => id !== taskId) : [...s.completedTasks, taskId] })),
    setAssignmentFile: (file) => setState((s) => ({ ...s, assignmentFile: file })),
    setWrittenAnswer: (answer) => setState((s) => ({ ...s, writtenAnswer: answer })),
    submitAssignment: () => setState((s) => ({ ...s, assignmentSubmitted: true })),
    updatePersonalData: (data) => setState((s) => ({ ...s, personalData: { ...s.personalData, ...data } })),
    setDocument: (key, file) => setState((s) => ({ ...s, documents: { ...s.documents, [key]: file } })),
    submitAdministration: () => setState((s) => ({ ...s, administrationSubmitted: true, verificationStatus: 'pending' })),
    setVerificationStatus: (status) => setState((s) => ({ ...s, verificationStatus: status })),
    resetDemo: () => setState(initialState),
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
