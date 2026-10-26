import React, { createContext, useState } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getStoredUser());
  const [token, setToken] = useState(() => authService.getToken());
  const [isDemoMode, setIsDemoMode] = useState(() => authService.isDemoMode());

  const login = async (identifier, password) => {
    const result = await authService.login(identifier, password);
    setUser(result.user);
    setToken(result.token);
    setIsDemoMode(false);
    return result;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setToken(null);
    setIsDemoMode(false);
  };

  const enterDemoMode = () => {
    authService.enterDemoMode();
    setIsDemoMode(true);
  };

  const exitDemoMode = () => {
    authService.exitDemoMode();
    setIsDemoMode(false);
  };

  const isAuthenticated = Boolean(user && token);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isDemoMode,
        login,
        logout,
        enterDemoMode,
        exitDemoMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
