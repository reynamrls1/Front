import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus } from 'lucide-react';

export function IngresosInsumosPage() {
  const ingresos = [
    { id: '1', insumo: 'Harina', cantidad: 50, unidad: 'kg', fecha: '2025-11-05', proveedor: 'Distribuidora XYZ' },
    { id: '2', insumo: 'Aceite', cantidad: 20, unidad: 'L', fecha: '2025-11-04', proveedor: 'Comercial ABC' },
    { id: '3', insumo: 'Azúcar', cantidad: 30, unidad: 'kg', fecha: '2025-11-03', proveedor: 'Distribuidora XYZ' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Ingresos de Insumos</h2>
          <p className="text-gray-600">Registra el ingreso de insumos al inventario</p>
        </div>
        <Button className="relative group/ingreso">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/ingreso:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/ingreso:rotate-90 transition-transform duration-300" />
            Registrar Ingreso
          </span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Insumo</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Proveedor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ingresos.map((ingreso) => (
              <TableRow key={ingreso.id}>
                <TableCell className="text-gray-900">{ingreso.insumo}</TableCell>
                <TableCell>{ingreso.cantidad}</TableCell>
                <TableCell>{ingreso.unidad}</TableCell>
                <TableCell>{ingreso.fecha}</TableCell>
                <TableCell>{ingreso.proveedor}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
