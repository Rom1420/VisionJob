import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface UserProfile {
  name: string;
  job: string;
  sector: string;
  experience: number;
  education: string;
  consentGiven: boolean;
  selectedSkills?: string[];
  selectedTasks?: string[];
}

export interface UserState {
  profile: UserProfile | null;
  answers: number[];
  riskScore: number | null;
}

interface UserContextValue {
  state: UserState;
  setProfile: (profile: UserProfile) => void;
  setAnswersAndScore: (answers: number[], score: number) => void;
  clearData: () => void;
}

const STORAGE_KEY = "visionjob_user";

const defaultState: UserState = {
  profile: null,
  answers: [],
  riskScore: null,
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    // sessionStorage : données effacées à la fermeture de l'onglet (pas de persistance long terme)
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Si le stockage échoue (mode privé strict), on continue sans persister
    }
  }, [state]);

  const setProfile = (profile: UserProfile) => {
    setState((prev) => ({ ...prev, profile }));
  };

  const setAnswersAndScore = (answers: number[], score: number) => {
    setState((prev) => ({ ...prev, answers, riskScore: score }));
  };

  const clearData = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  };

  return (
    <UserContext.Provider value={{ state, setProfile, setAnswersAndScore, clearData }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside UserProvider");
  return ctx;
}
