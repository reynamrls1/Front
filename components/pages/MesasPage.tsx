import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Users } from 'lucide-react';

export function MesasPage() {
  const mesas = [
    { numero: 1, capacidad: 4, estado: 'Disponible', zona: 'Interior' },
    { numero: 2, capacidad: 2, estado: 'Ocupada', zona: 'Interior' },
    { numero: 3, capacidad: 6, estado: 'Reservada', zona: 'Terraza' },
    { numero: 4, capacidad: 4, estado: 'Disponible', zona: 'Interior' },
    { numero: 5, capacidad: 8, estado: 'Ocupada', zona: 'Terraza' },
    { numero: 6, capacidad: 2, estado: 'Disponible', zona: 'Barra' },
  ];

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'Disponible':
        return 'bg-green-500';
      case 'Ocupada':
        return 'bg-red-500';
      case 'Reservada':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Banner with Image */}
      <Card className="relative p-0 border-0 overflow-hidden h-48">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651209315802-12190ccfee26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBkaW5pbmd8ZW58MXx8fHwxNzYyNDY1MzAwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Restaurant tables"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-blue-900/70"></div>
        </div>
        <div className="relative z-10 h-full flex items-center justify-between px-8">
          <div className="text-white space-y-2">
            <h2 className="text-white">Gestión de Mesas</h2>
            <p className="text-blue-100">Administra las mesas del restaurante</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mesas.map((mesa) => (
          <Card key={mesa.numero} className="group relative p-8 border-0 bg-white hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden">
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${
              mesa.estado === 'Disponible' ? 'from-green-500 to-emerald-500' :
              mesa.estado === 'Ocupada' ? 'from-red-500 to-rose-500' :
              'from-blue-500 to-indigo-500'
            }`}></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-gray-900 mb-1">Mesa {mesa.numero}</h3>
                  <p className="text-sm text-gray-500">{mesa.zona}</p>
                </div>
                <Badge className={`${getEstadoColor(mesa.estado)} shadow-lg`}>
                  {mesa.estado}
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <div className={`p-2 rounded-xl ${
                  mesa.estado === 'Disponible' ? 'bg-green-100' :
                  mesa.estado === 'Ocupada' ? 'bg-red-100' :
                  'bg-blue-100'
                }`}>
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-sm">{mesa.capacidad} personas</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
