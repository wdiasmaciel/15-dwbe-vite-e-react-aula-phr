import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import Menu from './components/Menu';
import './App.css'

function App() {


  return (
    <>
      <h1>Prática 15</h1>

      <BrowserRouter>

        <Menu />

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

          <Route
            path="/Login"
            element={<Login />}
          />

        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App