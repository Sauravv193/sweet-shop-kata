import { createContext, useState, useContext, useEffect } from 'react';

// Create Context object
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Responsibilities:
 * 1. Manages global Authentication State (Token & User Role).
 * 2. Persists auth state to LocalStorage for session durability.
 * 3. Provides login/logout helper methods to the rest of the app.
 */
export const AuthProvider = ({ children }) => {
  // Initialize state from LocalStorage to handle page refreshes
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role')); 
  const [user, setUser] = useState(null);

  // Side Effect: Sync state with LocalStorage whenever token/role changes
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      if (role) localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }
  }, [token, role]);

  /**
   * Login Action
   * Updates state with new credentials received from Backend.
   */
  const login = (newToken, newRole) => {
    setToken(newToken);
    setRole(newRole);
    setUser({ role: newRole }); 
  };

  /**
   * Logout Action
   * Clears all auth state.
   */
  const logout = () => {
    setToken(null);
    setRole(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook for cleaner access in components
export const useAuth = () => useContext(AuthContext);