function Input(props) {

    return (
        // nao necessáriamente precisaria colocar as props dessa maneira, pode usar sprite
        // <input 
        //     type={ props.tipo }
        //     placeholder={ props.placeholder }
        //     className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
        //     value={ props.valor }
        //     onChange={ props.naAlteracao }
        // />

        // Versao com sprites
        <input 
            className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
            {...props}
        />
    );

}

export default Input;