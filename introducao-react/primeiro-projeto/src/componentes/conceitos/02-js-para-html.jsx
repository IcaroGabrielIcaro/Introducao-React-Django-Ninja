function JsParaHtml() {

    // É possivel definir coisas aqui fora e passar para dentro do html
    const mensagem = "Esse aqui já é o segundo componente!";

    return (
        <div>
            {/* A mensagem deve ser passada por meio de chaves */}
            <p>{ mensagem }</p>
        </div>
    );

}

export default JsParaHtml;