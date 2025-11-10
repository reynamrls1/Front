import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

export function InsumosProductosPage() {
  const relaciones = [
    { producto: 'Pizza Margherita', insumo: 'Harina', cantidad: 0.3, unidad: 'kg' },
    { producto: 'Pizza Margherita', insumo: 'Queso', cantidad: 0.2, unidad: 'kg' },
    { producto: 'Café Americano', insumo: 'Café', cantidad: 0.02, unidad: 'kg' },
    { producto: 'Ensalada César', insumo: 'Lechuga', cantidad: 0.15, unidad: 'kg' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Insumos - Productos</h2>
        <p className="text-gray-600">Relación de insumos requeridos por producto</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Insumo</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Unidad</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {relaciones.map((rel, index) => (
              <TableRow key={index}>
                <TableCell className="text-gray-900">{rel.producto}</TableCell>
                <TableCell>{rel.insumo}</TableCell>
                <TableCell>{rel.cantidad}</TableCell>
                <TableCell>{rel.unidad}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
