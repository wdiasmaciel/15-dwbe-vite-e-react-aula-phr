import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

function App() {


  return (
    <>
      <h1>Prática 15</h1>

      <BrowserRouter>

        menu();

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/produtos"
            element={<Produto />}
          />

          <Route
            path="/produtos/novo"
            element={<CadastroProduto />}
          />

        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App