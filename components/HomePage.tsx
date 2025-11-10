import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  ArrowRight,
  FileText,
  Utensils,
  Sparkles,
  Zap
} from 'lucide-react';

interface HomePageProps {
  onNavigate: () => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Package,
      title: 'Gestión de Productos',
      description: 'Administra tu inventario de productos e insumos de forma eficiente',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: ShoppingCart,
      title: 'Control de Órdenes',
      description: 'Gestiona pedidos y órdenes en tiempo real',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: FileText,
      title: 'Facturación',
      description: 'Emite y gestiona facturas de forma rápida y sencilla',
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      icon: BarChart3,
      title: 'Reportes e Ingresos',
      description: 'Visualiza estadísticas y analiza tus ingresos',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Utensils,
      title: 'Gestión de Mesas',
      description: 'Administra mesas y reservaciones de tu restaurante',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Users,
      title: 'Administración Completa',
      description: 'Todas las herramientas que necesitas en un solo lugar',
      gradient: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl"></div>
      </div>
      {/* Header */}
      <header className="border-b border-white/20 bg-white/70 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-2.5 rounded-2xl shadow-xl shadow-blue-500/30">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-gray-900">Sistema de Gestión</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-500">En línea</span>
                </div>
              </div>
            </div>
            <Button 
              onClick={onNavigate}
              className="relative overflow-hidden after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-500"
            >
              <span className="relative z-10 flex items-center gap-2">
                Ir al Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-200/50 text-blue-700 px-5 py-2.5 rounded-full text-sm backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>Sistema Integral de Gestión Empresarial</span>
          </div>
          
            <h1 className="text-gray-900 leading-tight">
              Gestiona tu Negocio de Forma{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Inteligente
              </span>
            </h1>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Sistema completo para administrar productos, inventario, órdenes, facturación, 
              mesas y reservaciones. Todo lo que necesitas para operar tu negocio eficientemente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center pt-6">
            <Button 
              onClick={onNavigate}
              size="lg"
              className="relative overflow-hidden group/btn"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-xl"></span>
              <span className="relative z-10 flex items-center gap-2">
                <Zap className="w-5 h-5 group-hover/btn:rotate-12 group-hover/btn:scale-125 transition-all duration-300" />
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
              <Button 
                size="lg"
                variant="outline"
                className="relative group/demo"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover/demo:opacity-10 transition-opacity duration-300"></span>
                <span className="relative z-10">Ver Demo</span>
              </Button>
            </div>
          </div>

          {/* Right side - Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 z-10"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1748609339084-ea43ec1b8fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjI0NjUzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Business Dashboard"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent z-10"></div>
            </div>
            {/* Floating card decoration */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-2xl z-20">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ingresos</p>
                  <p className="text-gray-900">+125%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">Funcionalidades Principales</h2>
          <p className="text-gray-600 text-lg">
            Todo lo que necesitas para gestionar tu negocio en un solo lugar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group p-8 hover:shadow-2xl transition-all duration-500 border-0 bg-white/60 backdrop-blur-sm hover:bg-white hover:scale-105 cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 from-blue-500 to-indigo-500"></div>
              <div className={`bg-gradient-to-br ${feature.gradient} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <div className="mt-4 flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-sm">Explorar</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 border-0 text-white p-16 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          <div className="relative text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Empieza gratis hoy</span>
            </div>
            <h2 className="text-white max-w-3xl mx-auto">
              ¿Listo para optimizar tu negocio?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
              Accede al dashboard y comienza a gestionar todos los aspectos de tu negocio 
              de manera eficiente y organizada.
            </p>
            <Button 
              onClick={onNavigate}
              size="lg"
              className="bg-white text-blue-600 hover:bg-white shadow-2xl hover:shadow-[0_20px_60px_rgba(59,130,246,0.5)] transition-all hover:scale-110 px-10 border-2 border-white/50 relative group/cta"
            >
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover/cta:opacity-20 transition-opacity duration-300 blur-xl"></span>
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-5 h-5 group-hover/cta:rotate-180 transition-transform duration-500" />
                Acceder al Dashboard
                <ArrowRight className="w-5 h-5 group-hover/cta:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/20 bg-white/40 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-2 rounded-xl shadow-lg">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-900">Sistema de Gestión</span>
            </div>
            <p className="text-gray-600 text-sm">© 2025 Sistema de Gestión. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
