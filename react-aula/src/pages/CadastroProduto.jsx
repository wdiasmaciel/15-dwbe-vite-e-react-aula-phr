import { useNavigate } from 'react-router-dom';
import produtos from '../db/produtos';
import '../styles/estilo.css';

export default function CadastroProduto() {
    const navigate = useNavigate();

    function cadastrarProduto(event) {
        event.preventDefault();

        const dados = new FormData(event.currentTarget);
        const novoProduto = {
            id: Math.max(0, ...produtos.map(produto => produto.id)) + 1,
            nome: dados.get('nome').trim(),
            preco: Number(dados.get('preco')),
            descricao: dados.get('descricao').trim(),
            categoria: dados.get('categoria').trim(),
            imagem: dados.get('imagem').trim()
        };
        
        novoProduto.imagem = 'https://picsum.photos/seed/teclado/400/300';

        produtos.push(novoProduto);

        // Voltar para a página de produtos:
        navigate('/produtos');
    }

    return (
        <main>
            <h1>Cadastrar produto</h1>

            <form className="formulario-produto" onSubmit={cadastrarProduto}>
                <label>
                    Nome
                    <input name="nome" type="text" required />
                </label>

                <label>
                    Preço
                    <input name="preco" type="number" min="0.01" step="0.01" required />
                </label>

                <label>
                    Descrição
                    <textarea name="descricao" required />
                </label>

                <label>
                    Categoria
                    <input name="categoria" type="text" required />
                </label>

                <label>
                    URL da imagem
                    <input name="imagem" type="text" required />
                </label>

                <button className="formulario-produto-botao" type="submit">
                    Cadastrar produto
                </button>
            </form>
        </main>
    );
}
