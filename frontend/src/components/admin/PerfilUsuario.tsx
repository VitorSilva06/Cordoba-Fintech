import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { User } from 'lucide-react';

export function PerfilUsuario() {
  const [nome, setNome] = useState('João Silva');
  const [email, setEmail] = useState('joao@exemplo.com');
  const [telefone, setTelefone] = useState('(11) 98765-4321');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Perfil do Usuário</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Gerencie suas informações pessoais</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Informações Pessoais</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Atualize suas informações de perfil
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-[#FFC107] text-[#1E1E1E] text-2xl">
                <User className="w-10 h-10" />
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" className="border-[#A8FFF0]/30 text-[#A8FFF0]">
              Alterar Foto
            </Button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nome" className="text-[#A8FFF0]">Nome</Label>
            <Input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#A8FFF0]">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefone" className="text-[#A8FFF0]">Telefone</Label>
            <Input
              id="telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            Salvar Alterações
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

