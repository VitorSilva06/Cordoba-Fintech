import { Button } from '../ui/button';
import { Bell, LogOut, User, Menu } from 'lucide-react';
import { Badge } from '../ui/badge';

interface HeaderProps {
  userProfile: string;
  onLogout: () => void;
  onMenuToggle?: () => void;
}

export function Header({ userProfile, onLogout, onMenuToggle }: HeaderProps) {
  return (
    <header className="h-16 bg-[#2E1C80] border-b border-[#A8FFF0]/20 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button 
            onClick={onMenuToggle}
            className="lg:hidden p-2 text-[#A8FFF0] hover:bg-[#A8FFF0]/10 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div>
          <h2 className="text-[#A8FFF0] text-sm md:text-base lg:text-lg">Sistema de Gestão de Cobrança</h2>
          <p className="text-[#A8FFF0]/70 text-xs md:text-sm hidden sm:block">Bem-vindo ao painel de {userProfile}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <button className="relative p-2 text-[#A8FFF0] hover:bg-[#A8FFF0]/10 rounded-lg transition-colors">
          <Bell className="w-4 h-4 md:w-5 md:h-5" />
          <Badge className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 p-0 flex items-center justify-center bg-[#FFC107] text-[#1E1E1E] text-xs">
            3
          </Badge>
        </button>
        <div className="hidden md:flex items-center gap-3 px-3 py-2 bg-[#3a2694] rounded-lg border border-[#A8FFF0]/20">
          <div className="w-8 h-8 bg-[#FFC107] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-[#1E1E1E]" />
          </div>
          <span className="text-[#A8FFF0] text-sm">{userProfile}</span>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onLogout} 
          className="gap-1 md:gap-2 border-[#A8FFF0]/30 text-[#A8FFF0] hover:bg-[#A8FFF0]/10 text-xs md:text-sm"
        >
          <LogOut className="w-3 h-3 md:w-4 md:h-4" />
          <span className="hidden sm:inline">Sair</span>
        </Button>
      </div>
    </header>
  );
}
