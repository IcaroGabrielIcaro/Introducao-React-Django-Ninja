import { ChevronRightIcon, TrashIcon } from "lucide-react"
import { useNavigate } from "react-router-dom";
import Botao from "./Botao";

function Tarefas({ tarefas, aoClicarTarefa, aoClicarDeletarTarefa, banana }) {

// function Tarefas(props) {

    // O que está vindo pelo props?
    // tarefas -> array
    // aoClicarTarefa -> funcao
    // aoClicarDeletarTarefa -> funcao
    // banana -> string

    // para usar um props pode usar por meio do props.tarefas ou props.aoClicarTarefa()
    // { props.tarefas.map((tarefa) => (); }



    // Para conseguir ir daqui para a tela de detalhamento ao clicar no botao
    const navegar = useNavigate();

    function aoClicarVerDetalhes(tarefa) {

        // É possível fazer assim, mas pode dar algum problema alguma hora
        // navegar(`/tarefa?titulo=${tarefa.titulo}&descricao=${tarefa.descricao}`);

        const query = new URLSearchParams();
        query.set("titulo", tarefa.titulo);
        query.set("descricao", tarefa.descricao);

        navegar(`/tarefa?${query.toString()}`);

    }

    return (

        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">

            {/* Substituto do @for do Angular */}
            { tarefas.map((tarefa) => (

                // o key vai ser usando pelo react para questao de performance, 
                // tem que ser um atributo unico
                <li key={tarefa.id} className="flex gap-2">

                    {/* Ao clicar nesse botao eu quero atualizar o status da tarefa com a funcao que está no principal */}
                    <button 
                        // Como é preciso colocar parametro dentro da funcao, coloca como arrow function
                        onClick={() => aoClicarTarefa(tarefa.id) } 

                        // Como eu só quero que fique com a linha em cima do nome caso a tarefa estiver concluída
                        // é possivel fazer da seguite forma
                        className={`bg-slate-400 text-left w-full text-white p-2 rounded-md ${
                            tarefa.estaCompleta && "line-through"
                        }`}
                    >
                        { tarefa.titulo }
                    </button>

                    {/* Icones no react podem ser pegos por uma biblioteca */}
                    <Botao onClick={ () => aoClicarVerDetalhes(tarefa) }>
                        <ChevronRightIcon />
                    </Botao>

                    <Botao onClick={ () => aoClicarDeletarTarefa(tarefa.id) }>
                        <TrashIcon />
                    </Botao>

                </li>
            )) }

        </ul>
    );

}

export default Tarefas;