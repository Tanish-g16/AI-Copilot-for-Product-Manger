import React from 'react';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { WorkspaceProvider } from '../context/WorkspaceContext';
import { Toaster } from 'sonner';

function SonnerWithTheme() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="top-right" richColors closeButton />;
}

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WorkspaceProvider>
          {children}
          <SonnerWithTheme />
        </WorkspaceProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppProviders;
