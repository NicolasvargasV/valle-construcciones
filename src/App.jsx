import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Paneles from './pages/Paneles.jsx'
import Casas from './pages/Casas.jsx'
import CasasLinea from './pages/CasasLinea.jsx'
import CasaModelo from './pages/CasaModelo.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Contacto from './pages/Contacto.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

const Admin = lazy(() => import('./pages/admin/Admin.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="paneles" element={<Paneles />} />
        <Route path="casas" element={<Casas />} />
        <Route path="casas/:linea" element={<CasasLinea />} />
        <Route path="casas/:linea/:slug" element={<CasaModelo />} />
        <Route path="nosotros" element={<Nosotros />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
      <Route path="admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
    </Routes>
  )
}
