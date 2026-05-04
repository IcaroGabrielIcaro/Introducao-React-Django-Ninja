import { useState } from "react";
import Input from "./Input";

function AdicionarTarefa({ aoEnviarAdicionarTarefa }) {

    // Props:
    // aoEnviarAdicionarTarefa -> funcao

    // É preciso alguma forma de ter acesso a esses inputs
    // No react existem diferentes formas, mas aqui vai ser usado state também
    const [titulo, setarTitulo] = useState("");
    const [descricao, setarDescricao] = useState("");

    // Renderização de um formulário
    return (
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">

            {/* Como ta repetindo inputs, pode colocar ele em componente separado e deixar a estilizacao lá */}
            <Input type="text" 
                placeholder="Digite o título da tarefa" 
                value={ titulo }
                // Ele vai atualizando o titulo conforme for escrevendo
                onChange={ (event) => setarTitulo(event.target.value) }
            />

            <Input type="text" 
                placeholder="Digite a descrição da tarefa"
                value={ descricao }
                onChange={ (event) => setarDescricao(event.target.value) }
            />

            <button 
                className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
                onClick={() => {
                    // Verificar se o titulo e a descrição estão preenchidos
                    // O trim vai tirar os espaços em branco no inicio e no fim
                    if (!titulo.trim() || !descricao.trim()) {
                        return alert("Preencha o titulo e a descrição da tarefa.");
                    }

                    aoEnviarAdicionarTarefa(titulo, descricao);
                    setarTitulo("");
                    setarDescricao("");
                } }
            >
                Adicionar
            </button>

        </div>
    );

}

export default AdicionarTarefa;