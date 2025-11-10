// App.tsx (en la raíz o en src/)

import { useState } from 'react';
import { Dashboard } from '../components/Dashboard'; // Asume que Dashboard está en la carpeta 'components/'

function App() {
  const [currentPage, setCurrentPage] = useState('Inicio'); // Estado para controlar la navegación
  
  // Aquí puedes implementar la lógica para cambiar de página
  
  return (
    // Renderiza el componente Dashboard para mostrar la interfaz de Figma
    <Dashboard onNavigateHome={() => setCurrentPage('Inicio')} />
  );
}

export default App;