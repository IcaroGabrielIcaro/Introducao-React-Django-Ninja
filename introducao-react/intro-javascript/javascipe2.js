// Callback (função passada como argumento)
const logResultado = (mensagem) => {
    console.log("Callback:", mensagem);
};


// Funcao principal (async/await + fetch)
const carregarUsuarios = async (callback) => {
    try {
        // Fetch (requisição HTTP)
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Verificacao de erro http
        if (!response.ok) {
            throw new Error("erro ao buscar usuários");
        }

        // Coverte resposta para json
        const usuarios = await response.json();

        // Destructuring + map
        const usuariosFormatados = usuarios.map(({ id, name, email, address }) => {
            // destructuring desntro do objeto
            const { city } = address;

            return {
                id,
                name,
                email,
                city
            };
        });

        // uso do destructuring acima para evitar coisas assim
        // usuarios.map((usuario) => {
        //     const id = usuario.id;
        //     const name = usuario.name;
        //     const email = usuario.email;
        //     const address = usuario.address;
        // });

        // Filter
        const usuariosFiltrados = usuariosFormatados.filter(
            (user) => user.city === "McKenziehaven"
        );

        // Spread (copiando e adicionando dados)
        const usuariosComStatus = usuariosFiltrados.map((user) => ({
            ...user,
            ativo: true
        }));

        // Reduce (contar usuários ativos)
        const totalAtivos = usuariosComStatus.reduce(
            (acc, user) => (user.ativo ? acc + 1 : acc),
            0
        );

        // Callback sendo executado
        callback(`Total de usuários ativos: ${totalAtivos}`);

        // Renderizacao (simulacao com map)
        const listaHTML = usuariosComStatus.map(
            (user) => `
                <li>
                    ${user.name} - ${user.email} (${user.city})
                </li>
            `
        );

        // Simulando renderizacao
        console.log("lista de usuarios");
        console.log(listaHTML.join(""));
    } catch (error) {
        console.log("Erro", error.message);
    }
};

// Promise (exemplo separado)
const esperar = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// Execucao
const executar = async () => {
    await esperar(1000); // usando promise + await

    await carregarUsuarios(logResultado);
};

executar();