import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Plus, Check, X } from 'lucide-react';

export function ReservacionPage() {
  const reservaciones = [
    { id: 'RES-001', cliente: 'Juan Pérez', fecha: '2025-11-06', hora: '19:00', mesa: 3, personas: 4, estado: 'Confirmada' },
    { id: 'RES-002', cliente: 'María García', fecha: '2025-11-06', hora: '20:30', mesa: 5, personas: 6, estado: 'Pendiente' },
    { id: 'RES-003', cliente: 'Carlos Ruiz', fecha: '2025-11-07', hora: '18:00', mesa: 2, personas: 2, estado: 'Confirmada' },
    { id: 'RES-004', cliente: 'Ana López', fecha: '2025-11-07', hora: '21:00', mesa: 8, personas: 8, estado: 'Pendiente' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900">Reservaciones</h2>
          <p className="text-gray-600">Gestiona las reservaciones de mesas</p>
        </div>
        <Button className="relative group/reserva">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/reserva:opacity-100 transition-opacity duration-500 blur-lg"></span>
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4 group-hover/reserva:rotate-90 transition-transform duration-300" />
            Nueva Reservación
          </span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Reserva</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Mesa</TableHead>
              <TableHead>Personas</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservaciones.map((reserva) => (
              <TableRow key={reserva.id}>
                <TableCell className="text-gray-900">{reserva.id}</TableCell>
                <TableCell>{reserva.cliente}</TableCell>
                <TableCell>{reserva.fecha}</TableCell>
                <TableCell>{reserva.hora}</TableCell>
                <TableCell>Mesa {reserva.mesa}</TableCell>
                <TableCell>{reserva.personas}</TableCell>
                <TableCell>
                  <Badge
                    className={reserva.estado === 'Confirmada' ? 'bg-green-500' : 'bg-yellow-500'}
                  >
                    {reserva.estado}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="text-green-600">
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600">
                      <X className="w-4 h-4" />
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
