import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Plus, AlertTriangle } from 'lucide-react';

export function InsumosPage() {
  const insumos = [
    { id: '1', nombre: 'Harina', cantidad: 150, unidad: 'kg', minimo: 50, estado: 'ok' },
    { id: '2', nombre: 'Aceite', cantidad: 25, unidad: 'L', minimo: 30, estado: 'bajo' },
    { id: '3', nombre: 'Azúcar', cantidad: 80, unidad: 'kg', minimo: 40, estado: 'ok' },
    { id: '4', nombre: 'Sal', cantidad: 15, unidad: 'kg', minimo: 20, estado: 'bajo' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Insumos</h2>
          <p className="text-gray-600">Gestiona el inventario de insumos</p>
        </div>
        <Button className="relative group/insumo">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/insumo:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/insumo:rotate-90 transition-transform duration-300" />
            Nuevo Insumo
          </span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-yellow-200 bg-yellow-50">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600" />
            <div>
              <p className="text-sm text-gray-600">Stock Bajo</p>
              <p className="text-gray-900">2 insumos</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Insumo</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead>Stock Mínimo</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {insumos.map((insumo) => (
              <TableRow key={insumo.id}>
                <TableCell className="text-gray-900">{insumo.nombre}</TableCell>
                <TableCell>{insumo.cantidad}</TableCell>
                <TableCell>{insumo.unidad}</TableCell>
                <TableCell>{insumo.minimo}</TableCell>
                <TableCell>
                  <Badge
                    className={insumo.estado === 'ok' ? 'bg-green-500' : 'bg-yellow-500'}
                  >
                    {insumo.estado === 'ok' ? 'Normal' : 'Stock Bajo'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
