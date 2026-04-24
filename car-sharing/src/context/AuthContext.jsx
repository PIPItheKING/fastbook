import { createContext, useContext, useState } from 'react';
import { getUserByCode } from '../firebase/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem('carUser');
    return saved ? JSON.parse(saved) : null;
  });

  function login(code) {
    const found = getUserByCode(code.trim());
    if (!found) return false;
    setUser(found);
    sessionStorage.setItem('carUser', JSON.stringify(found));
    return true;
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem('carUser');
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
