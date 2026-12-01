import { Link } from 'react-router-dom'

export default function menu() {
    return (

        <nav>

            <Link to="/">
                Início
            </Link>

            <Link to="/produtos">
                Produtos
            </Link>

            <Link to="/produtos/novo">
                Novo Produto
            </Link>

            <Link to="/login">
                Login
            </Link>

        </nav>

    );

}
