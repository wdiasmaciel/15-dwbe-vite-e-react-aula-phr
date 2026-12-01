import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import Menu from './components/Menu';
import Home from './pages/Home';
import Produto from './pages/Produto';
import CadastroProduto from './pages/CadastroProduto';
import DetalhesProduto from './pages/DetalhesProduto';
import Pessoa from './pages/Pessoa';
import EdicaoPessoa from './pages/EdicaoPessoa';
import Login from './pages/Login';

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
            path="/produtos/:id"
            element={<DetalhesProduto />}
          />

          <Route
            path="/pessoas"
            element={<Pessoa />}
          />

          <Route
            path="/edicao/:id/:nome/:email"
            element={<EdicaoPessoa />}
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