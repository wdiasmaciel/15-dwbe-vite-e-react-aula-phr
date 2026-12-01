import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

export default function Exemplo() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/produtos"
                    element={<Produtos />}
                />

                <Route
                    path="/produtos/novo"
                    element={<CadastroProduto />}
                />

            </Routes>

        </BrowserRouter>

    );

}