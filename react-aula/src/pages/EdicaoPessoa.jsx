import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import '../styles/estilo.css';

export default function EdicaoPessoa() {
    const { id, nome, email } = useParams();

    return (
        <main>
            <h1>Editar pessoa</h1>
            <p>ID: {id}</p>
            <p>Nome: {nome}</p>
            <p>E-mail: {email}</p>
            <Link to="/pessoas">Voltar para pessoas</Link>
        </main>
    );
}
