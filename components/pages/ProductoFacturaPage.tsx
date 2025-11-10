import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

export function ProductoFacturaPage() {
  const detalles = [
    { factura: 'FAC-001', producto: 'Pizza Margherita', cantidad: 2, precio: 15.99, subtotal: 31.98 },
    { factura: 'FAC-001', producto: 'Tiramisu', cantidad: 1, precio: 6.99, subtotal: 6.99 },
    { factura: 'FAC-002', producto: 'Café Americano', cantidad: 3, precio: 3.50, subtotal: 10.50 },
    { factura: 'FAC-002', producto: 'Ensalada César', cantidad: 2, precio: 8.50, subtotal: 17.00 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Producto Factura</h2>
        <p className="text-gray-600">Detalle de productos facturados</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Factura</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Precio Unit.</TableHead>
              <TableHead>Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {detalles.map((detalle, index) => (
              <TableRow key={index}>
                <TableCell className="text-gray-900">{detalle.factura}</TableCell>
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
