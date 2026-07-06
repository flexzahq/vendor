import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  loadStaffSession,
  refreshStaffSession,
  type StaffSession,
} from "@/lib/auth";

type StaffAuthContextValue = {
  session: StaffSession | null;
  loading: boolean;
  setSession: (session: StaffSession | null) => void;
  refresh: () => Promise<void>;
};

const StaffAuthContext = createContext<StaffAuthContextValue | null>(null);

export function StaffAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<StaffSession | null>(() =>
    loadStaffSession(),
  );
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const current = loadStaffSession();
    if (!current?.token) {
      setSession(null);
      return;
    }
    try {
      const next = await refreshStaffSession(current.token);
      setSession(next);
    } catch {
      setSession(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const current = loadStaffSession();
      if (!current?.token) {
        if (!cancelled) {
          setSession(null);
          setLoading(false);
        }
        return;
      }
      try {
        const next = await refreshStaffSession(current.token);
        if (!cancelled) setSession(next);
      } catch {
        if (!cancelled) setSession(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({ session, loading, setSession, refresh }),
    [session, loading, refresh],
  );

  return (
    <StaffAuthContext.Provider value={value}>{children}</StaffAuthContext.Provider>
  );
}

export function useStaffAuth() {
  const ctx = useContext(StaffAuthContext);
  if (!ctx) throw new Error("useStaffAuth must be used within StaffAuthProvider");
  return ctx;
}
