import { Route, Routes } from 'react-router'
import Navegacion from './components/Navegacion.jsx'
import PiePagina from './components/PiePagina.jsx'
import Inicio from './pages/Inicio.jsx'
import Catalogo from './pages/Catalogo.jsx'
import DetalleLibro from './pages/DetalleLibro.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-800">
      <Navegacion />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/libros" element={<Catalogo />} />
          <Route path="/libros/:id" element={<DetalleLibro />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </div>
  )
}

export default App
