import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus } from 'lucide-react';

export function MedidasPage() {
  const medidas = [
    { id: '1', nombre: 'Kilogramo', abreviatura: 'kg', tipo: 'Peso' },
    { id: '2', nombre: 'Litro', abreviatura: 'L', tipo: 'Volumen' },
    { id: '3', nombre: 'Unidad', abreviatura: 'ud', tipo: 'Cantidad' },
    { id: '4', nombre: 'Gramo', abreviatura: 'g', tipo: 'Peso' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Medidas</h2>
          <p className="text-gray-600">Unidades de medida del sistema</p>
        </div>
        <Button className="relative group/medida">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/medida:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/medida:rotate-90 transition-transform duration-300" />
            Nueva Medida
          </span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Abreviatura</TableHead>
              <TableHead>Tipo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {medidas.map((medida) => (
              <TableRow key={medida.id}>
                <TableCell className="text-gray-900">{medida.nombre}</TableCell>
                <TableCell>{medida.abreviatura}</TableCell>
                <TableCell>{medida.tipo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
