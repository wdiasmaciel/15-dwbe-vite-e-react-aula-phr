import { useParams } from "react-router-dom";

export default function DetalhesProduto() {

    const { id } = useParams();

    return (
        <h1>
            Produto {id}
        </h1>
    );

}