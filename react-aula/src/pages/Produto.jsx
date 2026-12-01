import produtos from '../db/produtos'
import CardProduto from '../components/CardProduto'

export default function Produto() {
    return (
        <>
            <h1>Página de Produto</h1>

            <h2>Lista de Produtos</h2>

            <div className="painel">
                {
                    produtos.map(produto => (
                        <CardProduto
                            key={produto.id}
                            nome={produto.title}
                            preco={produto.price}
                            descricao={produto.description}
                            categoria={produto.category}
                            imagem={produto.image}
                        />
                    ))
                }
            </div>
        </>
    );
}