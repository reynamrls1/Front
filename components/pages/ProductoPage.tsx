import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export function ProductosPage() {
  const productos = [
    { id: '1', nombre: 'Pizza Margherita', categoria: 'Platos Principales', precio: 15.99, stock: 'Disponible', imagen: 'https://images.unsplash.com/photo-1617735605078-8a9336be0816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwaW5ncmVkaWVudHMlMjBraXRjaGVufGVufDF8fHx8MTc2MjM5MDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: '2', nombre: 'Café Americano', categoria: 'Bebidas', precio: 3.50, stock: 'Disponible', imagen: 'https://images.unsplash.com/photo-1617735605078-8a9336be0816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwaW5ncmVkaWVudHMlMjBraXRjaGVufGVufDF8fHx8MTc2MjM5MDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: '3', nombre: 'Tiramisu', categoria: 'Postres', precio: 6.99, stock: 'Limitado', imagen: 'https://images.unsplash.com/photo-1617735605078-8a9336be0816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwaW5ncmVkaWVudHMlMjBraXRjaGVufGVufDF8fHx8MTc2MjM5MDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: '4', nombre: 'Ensalada César', categoria: 'Entradas', precio: 8.50, stock: 'Disponible', imagen: 'https://images.unsplash.com/photo-1617735605078-8a9336be0816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwaW5ncmVkaWVudHMlMjBraXRjaGVufGVufDF8fHx8MTc2MjM5MDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080' },
  ];

  return (
    <div className="space-y-8">
      {/* Banner with Image */}
      <Card className="relative p-0 border-0 overflow-hidden h-48">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1617735605078-8a9336be0816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwaW5ncmVkaWVudHMlMjBraXRjaGVufGVufDF8fHx8MTc2MjM5MDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Products banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-indigo-900/70"></div>
        </div>
        <div className="relative z-10 h-full flex items-center justify-between px-8">
          <div className="text-white space-y-2">
            <h2 className="text-white">Gestión de Productos</h2>
            <p className="text-blue-100">Administra tu catálogo completo</p>
          </div>
          <Button className="relative group/add">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/add:opacity-100 transition-opacity duration-500 blur-lg"></span>
            <span className="relative z-10 flex items-center gap-2">
              <Plus className="w-4 h-4 group-hover/add:rotate-90 transition-transform duration-300" />
              Nuevo Producto
            </span>
          </Button>
        </div>
      </Card>

      <Card className="border-0 shadow-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productos.map((producto) => (
              <TableRow key={producto.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <ImageWithFallback
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-gray-900">{producto.nombre}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {producto.categoria}
                  </Badge>
                </TableCell>
                <TableCell>${producto.precio}</TableCell>
                <TableCell>
                  <Badge className={producto.stock === 'Disponible' ? 'bg-green-500' : 'bg-yellow-500'}>
                    {producto.stock}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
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
