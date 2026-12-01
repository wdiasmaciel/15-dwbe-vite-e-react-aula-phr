import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";
import { Link } from "react-router-dom";

export default function Exemplo() {

    return (
        <>
            <BrowserRouter>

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
            <Link to="/produtos">
                Produtos
            </Link>

            <Link to="/produtos/novo">
                Novo Produto
            </Link>
            
        </>
    );

}
