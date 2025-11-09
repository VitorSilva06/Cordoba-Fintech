import { useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { Login } from './components/auth/Login';
import { MFA } from './components/auth/MFA';
import { MainLayout } from './components/layout/MainLayout';

type AppView = 'landing' | 'login' | 'mfa' | 'app';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<'Diretor' | 'Gerente' | 'Operador' | 'Cliente'>('Diretor');

  if (currentView === 'landing') {
    return <LandingPage onNavigateToLogin={() => setCurrentView('login')} />;
  }

  if (currentView === 'login') {
    return <Login onLogin={(profile) => {
      setUserProfile(profile);
      setCurrentView('mfa');
    }} />;
  }

  if (currentView === 'mfa') {
    return <MFA onVerify={() => {
      setIsAuthenticated(true);
      setCurrentView('app');
    }} />;
  }

  return <MainLayout userProfile={userProfile} onLogout={() => {
    setIsAuthenticated(false);
    setCurrentView('landing');
  }} />;
}
