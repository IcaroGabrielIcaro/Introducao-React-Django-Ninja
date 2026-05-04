function Botao(props) {

    return (
        <button {...props} className="bg-slate-400 p-2 rounded-md text-white">

            {/* Essa props vai ser o que vai ser colocado dentro do botao */}
            { props.children }
        </button>
    );

}

export default Botao;