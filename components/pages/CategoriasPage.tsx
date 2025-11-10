import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';

interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  productosCount: number;
}

export function CategoriasPage() {
  const [categorias] = useState<Categoria[]>([
    { id: '1', nombre: 'Bebidas', descripcion: 'Bebidas frías y calientes', productosCount: 45 },
    { id: '2', nombre: 'Platos Principales', descripcion: 'Comidas principales', productosCount: 32 },
    { id: '3', nombre: 'Postres', descripcion: 'Postres y dulces', productosCount: 18 },
    { id: '4', nombre: 'Entradas', descripcion: 'Aperitivos y entradas', productosCount: 24 },
  ]);

  return (
    <div className="space-y-8">
      {/* Banner with Image */}
      <Card className="relative p-0 border-0 overflow-hidden h-40">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758657286956-f944e1d2e75a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbmV0d29yayUyMHBhdHRlcm58ZW58MXx8fHwxNzYyNDY1MzAxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Categories banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-indigo-900/80"></div>
        </div>
        <div className="relative z-10 h-full flex items-center justify-between px-8">
          <div className="text-white space-y-1">
            <h2 className="text-white text-3xl">Categorías</h2>
            <p className="text-purple-100">Organiza tu catálogo</p>
          </div>
          <Button className="relative group/add">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/add:opacity-100 transition-opacity duration-500 blur-lg"></span>
            <span className="relative z-10 flex items-center gap-2">
              <Plus className="w-4 h-4 group-hover/add:rotate-90 transition-transform duration-300" />
              Nueva Categoría
            </span>
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Productos</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categorias.map((cat) => (
                <TableRow key={cat.id}>
                  <TableCell className="text-gray-900">{cat.nombre}</TableCell>
                  <TableCell className="text-gray-600">{cat.descripcion}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {cat.productosCount} productos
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

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Agregar Categoría</h3>
          <form className="space-y-4">
            <div>
              <Label htmlFor="nombre">Nombre</Label>
              <Input id="nombre" placeholder="Ej: Bebidas" />
            </div>
            <div>
              <Label htmlFor="descripcion">Descripción</Label>
              <Input id="descripcion" placeholder="Descripción breve" />
            </div>
            <Button className="w-full relative group/save">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 opacity-0 group-hover/save:opacity-100 transition-opacity duration-500 blur-lg"></span>
              <span className="relative z-10">Guardar Categoría</span>
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
