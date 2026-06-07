import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Enquiries } from './pages/Enquiries'
import { Products } from './pages/Products'
import { SocialMedia } from './pages/SocialMedia'
import { Clients } from './pages/Clients'
import { AiAssistant } from './pages/AiAssistant'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/enquiries" element={<Enquiries />} />
        <Route path="/products" element={<Products />} />
        <Route path="/social" element={<SocialMedia />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/ai" element={<AiAssistant />} />
      </Route>
    </Routes>
  )
}
