const printarNoConsole = (mensagem) => {
    console.log(mensagem);
}

const carregarPosts = async (callback) => {

    try {

        // Faz requisição e espera ela chegar
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        // Caso venha com problema, gera erro
        if (!response.ok) {
            throw new Error("erro ao carregar posts");
        }

        // Posts espera transformar respota em json (eu não entendi o porque deve ter um await aqui, so estou aceitnado ser uma regra)
        const posts = await response.json();

        // filtrando lista de posts
        const postsUsuarioUm = posts.filter((post) => post.userId === 1);

        // mapeando para novo objeto
        const postsMapeados = postsUsuarioUm.map(({ id, title, body }) => {
            
            // // Por que deve colocar entre chaves?
            // const { titulo } = title;
            // const { resumo } = body.slice(0, 50);
            
            // return {
            //     id,
            //     titulo,
            //     resumo
            // };

            // Escrever assim é errado?
            return {
                id,
                titulo: title,
                resumo: body.slice(0, 50)
            }
        });

        // adicionando status para posts
        const postsComStatus = postsMapeados.map((post) => ({...post, ativo: true})); // porque tem que ficar ({})?

        // contando quantos posts tem
        const totalPosts = postsComStatus.reduce(
            (contador, posts) => {
                if (posts.ativo) {
                    return contador + 1;
                } else {
                    return contador;
                }
            },
            0
        )

        callback(`total de posts: ${totalPosts}`);

    } catch (error) {
        console.log(error.message);
    }

};

// o que é esse resolve?
const demora = (tempo) => new Promise((resolve) => setTimeout(resolve, tempo));

const rodar = async () => {
    await demora(1000);

    await carregarPosts(printarNoConsole);
}

rodar();