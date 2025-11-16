import { Routes, Route } from 'react-router-dom'
import Alunos from './pages/Alunos'
import Detalhes from './pages/Detalhes'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Alunos />} />
      <Route path="/detalhes/:id" element={<Detalhes />} />
    </Routes>
  )
}

export default App