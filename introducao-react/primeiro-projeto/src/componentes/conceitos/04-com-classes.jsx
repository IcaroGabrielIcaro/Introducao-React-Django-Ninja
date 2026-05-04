import React from "react";

// Componentes com classe é bem mais verboso e estão caindo em desuso
// É mais dificil de usar
// Não dá pra usar hooks diretamente dentro deles
class ComClasse extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            mensagem = "Estado com classe"
        };
    }

    componentDidMount() {
        console.log("É EXECUTADO QUANDO O USUÁRIO ACESSA PELA PRIMEIRA VEZ");
    }

    render() {

        return( 
            <div>
                <h1>Com classe</h1>
                <h2>{ this.state.mensagem }</h2>
            </div>
        )
    }
}

export default ComClasse;