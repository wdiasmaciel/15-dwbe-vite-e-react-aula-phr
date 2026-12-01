import { Link, useParams } from 'react-router-dom';
import produtos from '../db/produtos';

export default function DetalhesProduto() {
    const { id } = useParams();
    const produto = produtos.find(item => item.id === Number(id));

    if (!produto) {
        return (
            <section>
                <h1>Produto não encontrado</h1>
                <Link to="/produtos">Voltar para os produtos</Link>
            </section>
        );
    }

    return (
        <main>
            <h1>{produto.title}</h1>
            <img src={produto.image} alt={produto.title} />
            <p>{produto.description}</p>
            <p>Categoria: {produto.category}</p>
            <p>Preço: R$ {Number(produto.price).toFixed(2)}</p>
            <Link to="/produtos">Voltar para os produtos</Link>
        </main>
    );
}
