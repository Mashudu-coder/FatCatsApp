import { createContext, ReactNode, useContext, useState } from 'react';
import { RaceResult, results as initialResults } from '../data/results';

type ResultsContextValue = {
  results: RaceResult[];
  addResult: (result: RaceResult) => void;
  verifyByRace: (raceName: string) => void;
};

const ResultsContext = createContext<ResultsContextValue | undefined>(undefined);

// Holds the member's results, so a newly submitted result shows up in My Results
export function ResultsProvider({ children }: { children: ReactNode }) {
  const [results, setResults] = useState<RaceResult[]>(initialResults);

  const addResult = (result: RaceResult) => {
    setResults((current) => [result, ...current]);
  };

  // Called when an admin approves a pending result
  const verifyByRace = (raceName: string) => {
    setResults((current) =>
      current.map((r) =>
        r.raceName === raceName ? { ...r, status: 'verified' as const } : r
      )
    );
  };

  return (
    <ResultsContext.Provider value={{ results, addResult, verifyByRace }}>
      {children}
    </ResultsContext.Provider>
  );
}

export function useResults() {
  const context = useContext(ResultsContext);

  if (!context) {
    throw new Error('useResults must be used inside a ResultsProvider');
  }

  return context;
}