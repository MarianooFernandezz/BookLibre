import { TOKEN_KEY } from "@Service/Config";
import { createContext, useState, type ReactNode } from "react";

interface AuthContextType {
  userId: string | null;
  token: string | null;
  setUserId: (userId: string | null) => void;
  setAuthData: (userId: string | null, token: string | null) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  userId: null,
  token: null,
  setUserId: () => {},
  setAuthData: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userId, setUserIdState] = useState<string | null>(() => {
    return localStorage.getItem("userId");
  });
  const [token, setTokenState] = useState<string | null>(() => {
    return localStorage.getItem(TOKEN_KEY);
  });

  const setAuthData = (newUserId: string | null, newToken: string | null) => {
    setUserIdState(newUserId);
    setTokenState(newToken);
    if (newUserId) {
      localStorage.setItem("userId", newUserId);
    } else {
      localStorage.removeItem("userId");
    }
    if (newToken) {
      localStorage.setItem(TOKEN_KEY, newToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  };

  const setUserId = (newUserId: string | null) => {
    setUserIdState(newUserId);
    if (newUserId) {
      localStorage.setItem("userId", newUserId);
    } else {
      localStorage.removeItem("userId");
    }
  };

  const logout = () => {
    setAuthData(null, null);
  };

  return (
    <AuthContext.Provider
      value={{ userId, token, setUserId, setAuthData, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
