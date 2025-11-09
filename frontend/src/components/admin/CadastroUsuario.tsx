import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { UserPlus } from 'lucide-react';

export function CadastroUsuario() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [perfil, setPerfil] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Cadastro de Usuário</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Cadastre um novo usuário no sistema</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Novo Usuário</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Preencha os dados para cadastrar um novo usuário
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-[#A8FFF0]">Nome</Label>
            <Input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="Nome completo"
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
              placeholder="email@exemplo.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="perfil" className="text-[#A8FFF0]">Perfil</Label>
            <Select value={perfil} onValueChange={setPerfil}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o perfil" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diretor">Diretor</SelectItem>
                <SelectItem value="gerente">Gerente</SelectItem>
                <SelectItem value="operador">Operador</SelectItem>
                <SelectItem value="cliente">Cliente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="senha" className="text-[#A8FFF0]">Senha</Label>
            <Input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="••••••••"
            />
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            <UserPlus className="w-4 h-4 mr-2" />
            Cadastrar Usuário
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

