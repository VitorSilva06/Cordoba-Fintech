import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { ShieldX } from 'lucide-react';

export function Error403() {
  return (
    <div className="flex items-center justify-center min-h-[600px]">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <ShieldX className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-gray-900">Acesso Negado</h2>
          <p className="text-gray-600">
            Você não tem permissão para acessar esta área. Entre em contato com o administrador do sistema se você acredita que isso é um erro.
          </p>
          <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
            Voltar ao Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
