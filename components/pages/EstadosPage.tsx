import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { CircleDot } from 'lucide-react';

export function EstadosPage() {
  const estados = [
    { nombre: 'Pendiente', color: 'bg-yellow-500', count: 12 },
    { nombre: 'En Proceso', color: 'bg-blue-500', count: 8 },
    { nombre: 'Completado', color: 'bg-green-500', count: 45 },
    { nombre: 'Cancelado', color: 'bg-red-500', count: 3 },
    { nombre: 'En Espera', color: 'bg-orange-500', count: 5 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Estados</h2>
        <p className="text-gray-600">Gestiona los estados de órdenes y productos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {estados.map((estado, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center gap-4">
              <div className={`${estado.color} p-3 rounded-lg`}>
                <CircleDot className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900">{estado.nombre}</h3>
                <p className="text-gray-600">{estado.count} registros</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
