import Tarefas from "../componentes/Tarefas";
import AdicionarTarefa from "../componentes/AdicionarTarefa";
import '../App.css'
import { useState } from "react";
import { v4 } from "uuid";
import { useEffect } from "react";
import Titulo from "../componentes/Titulo";

function Principal() {

    // Eu preciso passar esse state para o componente de tarefas
    // O que eu devo fazer? Usar Props!!
    const [tarefas, setarTarefas] = useState(
        JSON.parse(localStorage.getItem("tarefas")) || [] // Pegar os dados que estão no localstorage ou uma lista vazia (vai ser o dado default)
    );




    // Para conseguir salvar esses dados no navegador para que eles nao sejam 
    // apagados ao atualizar ou fechar a pagina
    // pode-se usar o LocalStorage

    // o useEffect executa a funcao sempre que algum valor da lista for alterado
    // se eu coloco tarefas dentro da lista, sempre que tarefas for alterada, vai executar a funcao
    // "o efeito que vai ter quando a lista for alterada é a funcao"
    useEffect(() => {
        // o primeiro parametro é o nome para identificar o dado que estou armazenando
        // o segundo parametro é o que eu quero armazenar
        localStorage.setItem("tarefas", JSON.stringify(tarefas)); // converte lista (objeto js) para json

    }, [tarefas]);



    // carregando os dados de uma API

    // no react, qunado voce chama o useffect e passa como segundo parametro uma lista vazia,
    // essa funcao so vai ser executada uma vez e essa uma vez é quando o usuario acaba de acessar a aplicacao
    useEffect(() => {
        const pegarTarefas = async () => {
            // por causa do await, essa funcao era pra ser async, mas o useEffect nao pode ser, portanto
            // tem que criar uma funcao como retorno
    
            try {
                // chamar a API
                // Por padrao, ele pega o get, mas pode passar como segundo parametro um objeto que tem o metodo
                const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10', {
                    method: "GET"
                });

                // pegar os dados que ela retorna
                const data = await response.json();

                const tarefasCorrigidas = data.map(({ id, title, description, completed}) => {
                    return {
                        id,
                        titulo: title,
                        descricao: description,
                        estaCompleta: completed
                    };
                });
        
                // armazenar/persistir esses dados no state
                // setarTarefas(tarefasCorrigidas);
            } catch (error) {
                console.log(error.message);
            }
        };

        pegarTarefas();
    }, []);


    // Funcao que vai atualizar se a tarefa está completa ao clicar
    // Precisa saber qual é a tarefa que está sendo marcada
    function aoClicarTarefa(tarefaId) {

        const novasTarefas = tarefas.map(tarefa => {

            // Preciso atualizar essa tarefa
            if (tarefa.id === tarefaId) {

                return {
                    ...tarefa, // Tudo que está na tarefa
                    estaCompleta: !tarefa.estaCompleta // Modifica o estado
                };

            } 

            // Noa preciso atualizar essa tarefa
            return tarefa;
        });

        // Estou atualizando o meu estado para a nova lista de tarefas com a tarefa atualizada
        setarTarefas(novasTarefas);

    }

    function aoClicarDeletarTarefa(tarefaId) {

        // O filtro vai fazer uma nova lista com todas as tarefas com exceção da tarefa do tarefaId
        const novasTarefas = tarefas.filter(tarefa => tarefa.id !== tarefaId);

        setarTarefas(novasTarefas);

    }

    function aoEnviarAdicionarTarefa(titulo, descricao) {

        const novaTarefa = {
            // Para gerar ids aleatorios, existe a biblioteca uuid
            id: v4(),
            titulo,
            descricao,
            estaCompleta: false
        };

        // A nova lista vai ser todas as tarefas anteriores com a nova
        // Nao existe um push aqui
        setarTarefas([...tarefas, novaTarefa]);

    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">

                {/* A estilização pelo css é feita usando className */}
                {/* <h1 className="titulo">Gerenciador de Tarefas</h1> */}

                <Titulo>Gerenciador de Tarefas</Titulo>

                <AdicionarTarefa aoEnviarAdicionarTarefa={ aoEnviarAdicionarTarefa }/>

                {/* Tudo que voce passa por aqui, voce tem acesso no outro componente por meio da props */}
                <Tarefas 
                    tarefas={ tarefas } 
                    aoClicarTarefa={ aoClicarTarefa } 
                    aoClicarDeletarTarefa={ aoClicarDeletarTarefa } 
                    banana="banana"
                />
            </div>
        </div>
    );

}

export default Principal;