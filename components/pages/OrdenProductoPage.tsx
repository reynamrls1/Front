import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

export function OrdenProductoPage() {
  const detalles = [
    { orden: 'ORD-001', producto: 'Pizza Margherita', cantidad: 2, precio: 15.99, subtotal: 31.98 },
    { orden: 'ORD-001', producto: 'Café Americano', cantidad: 1, precio: 3.50, subtotal: 3.50 },
    { orden: 'ORD-002', producto: 'Ensalada César', cantidad: 3, precio: 8.50, subtotal: 25.50 },
    { orden: 'ORD-002', producto: 'Tiramisu', cantidad: 2, precio: 6.99, subtotal: 13.98 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Orden del Producto</h2>
        <p className="text-gray-600">Detalle de productos por orden</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Orden</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Precio Unit.</TableHead>
              <TableHead>Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {detalles.map((detalle, index) => (
              <TableRow key={index}>
                <TableCell className="text-gray-900">{detalle.orden}</TableCell>
                <TableCell>{detalle.producto}</TableCell>
                <TableCell>{detalle.cantidad}</TableCell>
                <TableCell>${detalle.precio}</TableCell>
                <TableCell>${detalle.subtotal.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
