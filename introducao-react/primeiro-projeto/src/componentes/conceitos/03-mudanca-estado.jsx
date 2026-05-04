import { useState } from "react";

function MudancaEstado() {

    // Para mudar o estado de uma variável
    // Exemplo: clica em um botão e o texto muda



    // Infelizmente dessa forma apenas não funciona

    // let mensagem = "Esse aqui já é o terceiro componente!";

    // return (
    //     <div>
    //         <h2>{ mensagem }</h2>

    //         {/* O onClick espera uma funcao */}
    //         <button onClick={() => { mensagem = "Fui clicado!"}}>Clique para mudar estado</button>
    //     </div>
    // );



    // Para mudança de estado é necessário fazer uso de funções especiais (hooks)
    // O usado aqui é o useState
    
    // State é uma variavel que voce altera, no react, que faz com que o componente seja
    // renderizado novamente, ou seja, que a funcao seja executada novamente e atualiza a tela

    // Da primeira forma, ele não atualizava de novo

    // Resumo: quando muda o state, a tela é atualizada

    // [valorDoState, funcaoQueVaiAlterarState] = useState(valorInicial)
    const [mensagem, setMessage] = useState("Esse aqui já é o terceiro componente!");

    return (
        <div>
            <h2>{ mensagem }</h2>

            <button onClick={() => {
                setMessage("Fui clicado!");
            }}>Clique para mudar estado</button>
        </div>
    );

}

export default MudancaEstado;