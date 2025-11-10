import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Plus, Eye } from 'lucide-react';

export function OrdenPage() {
  const ordenes = [
    { id: 'ORD-001', mesa: 2, items: 3, total: 45.50, estado: 'En Proceso', hora: '14:30' },
    { id: 'ORD-002', mesa: 5, items: 5, total: 78.99, estado: 'Pendiente', hora: '14:45' },
    { id: 'ORD-003', mesa: 1, items: 2, total: 23.00, estado: 'Completado', hora: '14:15' },
    { id: 'ORD-004', mesa: 3, items: 4, total: 56.75, estado: 'En Proceso', hora: '14:50' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Órdenes</h2>
          <p className="text-gray-600">Gestiona las órdenes activas</p>
        </div>
        <Button className="relative group/orden">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/orden:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/orden:rotate-90 transition-transform duration-300" />
            Nueva Orden
          </span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Orden</TableHead>
              <TableHead>Mesa</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ordenes.map((orden) => (
              <TableRow key={orden.id}>
                <TableCell className="text-gray-900">{orden.id}</TableCell>
                <TableCell>Mesa {orden.mesa}</TableCell>
                <TableCell>{orden.items} items</TableCell>
                <TableCell>${orden.total}</TableCell>
                <TableCell>{orden.hora}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      orden.estado === 'Completado'
                        ? 'bg-green-500'
                        : orden.estado === 'En Proceso'
                        ? 'bg-blue-500'
                        : 'bg-yellow-500'
                    }
                  >
                    {orden.estado}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Eye className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
