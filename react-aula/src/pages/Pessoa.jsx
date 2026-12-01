import { Link } from 'react-router-dom';
import pessoas from '../db/pessoas';

export default function Pessoa() {
    return (
        <>
            <h1>Página de Pessoas</h1>

            <div className="painel">
                {pessoas.map(pessoa => (
                    <article key={pessoa.id}>
                        <h2>{pessoa.nome}</h2>
                        <p>{pessoa.email}</p>
                        <Link
                            to={`/edicao/${pessoa.id}/${encodeURIComponent(pessoa.nome)}/${encodeURIComponent(pessoa.email)}`}
                        >
                            Editar
                        </Link>
                    </article>
                ))}
            </div>
        </>
    );
}