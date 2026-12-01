import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Exemplo01 from './components/exemplo01/Exemplo.jsx'

import './App.css'

function App() {
  return (
    <>
      <h1>Prática 15</h1>
      <BrowserRouter>
        <nav>
          <Link className="botao" to="/">Início</Link>
          <Link className="botao" to="/exemplo01">Exemplo 01</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={<h1>Prática 15</h1>}
          />
          <Route
            path="/exemplo01/*"
            element={<Exemplo01 />}
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App