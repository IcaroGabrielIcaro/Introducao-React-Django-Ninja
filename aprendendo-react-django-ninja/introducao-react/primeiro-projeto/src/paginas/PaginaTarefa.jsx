import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";
import Titulo from "../componentes/Titulo";

function PaginaTarefa() {

    // Essa tela é pensada para ser renderizada quando clicar em uma tarefa
    // mas como a pagina vai saber qual tarefa estamos?
    // Query params na url: localhost:5500/tarefas?titulo=Estudar&descricao=123

    // Para isso vou fazer uso do useSearchParams do react-router-dom
    // ele retona uma lista e eu quero o primeiro elemento da lista que é o searchParams
    const [searchParams] = useSearchParams();

    const titulo = searchParams.get("titulo");
    const descricao = searchParams.get("descricao");

    const navegar = useNavigate();

    return (
        <div className="h-screen w-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">

                <div className="flex justify-center relative mb-6">
                    <button
                        // Ele vai voltar para a pagina anterioir
                        onClick={ () => navegar(-1) }
                        className="absolute left-0 top-0 botton-0 text-slate-100"
                    >
                        <ChevronLeftIcon />
                    </button>
                    <Titulo>Detalhes da Tarefa</Titulo>
                </div>

                <div className="bg-slate-200 p-4 rounded-md">
                    <h2 className="text-lg font-bold text-slate-600">{ titulo }</h2>
                    <p className="text-slate-600">{ descricao }</p>
                </div>
            </div>
        </div>
    );
    
}

export default PaginaTarefa;