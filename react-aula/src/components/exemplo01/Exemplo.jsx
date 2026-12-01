import { Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Produto from "./Produto";
import CadastroProduto from "./CadastroProduto";

export default function Exemplo() {
    return (
        <>
            <nav>
                <Link className="botao" to="/exemplo01">
                    Home
                </Link>

                <Link className="botao" to="/exemplo01/produtos">
                    Produtos
                </Link>

                <Link className="botao" to="/exemplo01/produtos/novo">
                    Novo Produto
                </Link>
            </nav>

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
        </>
    );
}
