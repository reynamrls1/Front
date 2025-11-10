import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Plus, Eye, Download } from 'lucide-react';

export function FacturasPage() {
  const facturas = [
    { id: 'FAC-001', cliente: 'Juan Pérez', fecha: '2025-11-05', total: 150.50, estado: 'Pagada' },
    { id: 'FAC-002', cliente: 'María García', fecha: '2025-11-05', total: 89.99, estado: 'Pendiente' },
    { id: 'FAC-003', cliente: 'Carlos Ruiz', fecha: '2025-11-04', total: 234.75, estado: 'Pagada' },
    { id: 'FAC-004', cliente: 'Ana López', fecha: '2025-11-04', total: 67.30, estado: 'Vencida' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Facturas</h2>
          <p className="text-gray-600">Gestiona y consulta facturas</p>
        </div>
        <Button className="relative group/invoice">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/invoice:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/invoice:rotate-90 transition-transform duration-300" />
            Nueva Factura
          </span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Factura</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {facturas.map((factura) => (
              <TableRow key={factura.id}>
                <TableCell className="text-gray-900">{factura.id}</TableCell>
                <TableCell>{factura.cliente}</TableCell>
                <TableCell>{factura.fecha}</TableCell>
                <TableCell>${factura.total.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      factura.estado === 'Pagada'
                        ? 'bg-green-500'
                        : factura.estado === 'Pendiente'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }
                  >
                    {factura.estado}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
