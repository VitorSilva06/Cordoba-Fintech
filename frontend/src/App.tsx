import { useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { Login } from './components/auth/Login';
import { MFA } from './components/auth/MFA';
import { MainLayout } from './components/layout/MainLayout';
import { Toaster } from './components/ui/sonner';

type AppView = 'landing' | 'login' | 'mfa' | 'app';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<'Diretor' | 'Gerente' | 'Operador' | 'Cliente'>('Diretor');

  return (
    <>
      <Toaster />
      {currentView === 'landing' && (
        <LandingPage onNavigateToLogin={() => setCurrentView('login')} />
      )}
      {currentView === 'login' && (
        <Login onLogin={(profile) => {
          setUserProfile(profile);
          setCurrentView('mfa');
        }} />
      )}
      {currentView === 'mfa' && (
        <MFA onVerify={() => {
          setIsAuthenticated(true);
          setCurrentView('app');
        }} />
      )}
      {currentView === 'app' && (
        <MainLayout userProfile={userProfile} onLogout={() => {
          setIsAuthenticated(false);
          setCurrentView('landing');
        }} />
      )}
    </>
  );
}
