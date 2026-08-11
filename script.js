const pergunta = document.querySelector("#pergunta");
const botao = document.querySelector("#botao");
const historico = document.querySelector("#historico");

function transformarEmTextoSeguro(texto) {
    const divFantasma = document.createElement("div");
    divFantasma.textContent = texto;
    return divFantasma.innerHTML;
}

pergunta.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        botao.click();
    }
});

botao.addEventListener("click", async () => {

    const texto = pergunta.value.trim();

    // Não faz nada se estiver vazio
    if (texto === "") {
        return;
    }

    const dataAtual = new Date().toLocaleString("pt-BR");



    // Mostra a pergunta do usuário
    historico.innerHTML += `
    
        <small><strong>Data:</strong> ${dataAtual}</small>
        <div class="pergunta-historico">
        
            <strong>Você:</strong>
            <p>${transformarEmTextoSeguro(texto)}</p>
        </div>
    `;


    // Limpa o input
    pergunta.value = "";


    // Mostra "Pensando..."
    historico.innerHTML += `
        <div class="resposta-historico" id="pensando">
            <strong>IA:</strong>
            <p>Pensando...</p>
        </div>
    `;

    rolarParaFinal();


    try {

        // Envia a pergunta para a IA
        const resultado = await puter.ai.chat(texto);

        // Pega a resposta
        const textoResposta = resultado.message.content;


        // Remove "Pensando..."
        const pensando = document.querySelector("#pensando");

        if (pensando) {
            pensando.remove();
        }


        // Mostra a resposta da IA
        historico.innerHTML += `
            <div class="resposta-historico">
                <strong>IA:</strong>
                <p>${textoResposta}</p>
            </div>
        `;
        rolarParaFinal();


        // Cria o objeto da conversa
        const conversa = {
            pergunta: texto,
            resposta: textoResposta,
            data: dataAtual
        };


        // Pega o histórico salvo
        const listaHistorico =
            JSON.parse(localStorage.getItem("historico")) || [];


        // Adiciona a conversa
        listaHistorico.push(conversa);


        // Salva novamente
        localStorage.setItem(
            "historico",
            JSON.stringify(listaHistorico)
        );


    } catch (erro) {

        console.error(erro);

        const pensando = document.querySelector("#pensando");

        if (pensando) {
            pensando.remove();
        }

        historico.innerHTML += `
            <div class=resposta-historico">
                <strong>IA:</strong>
                <p>Ocorreu um erro ao tentar responder.</p>
            </div>
        `;
        rolarParaFinal();
    }

});


function mostrarHistorico() {

    const historico =
        JSON.parse(localStorage.getItem("historico")) || [];

    const areaHistorico =
        document.querySelector("#historico");

    areaHistorico.innerHTML = "";

    historico.forEach((conversa) => {

        areaHistorico.innerHTML += `
            <div class="conversa-historico">
            
            <small><strong>Data:</strong> ${conversa.data}</small>
      
            <div class="pergunta-historico">
                <strong>Você:</strong>
               <p>${transformarEmTextoSeguro(conversa.pergunta)}</p>
                </div>

            <div class="resposta-historico">
                <strong>IA:</strong>
                <p>${conversa.resposta}</p>
            </div>
        </div>
        `;

    });
    console.log("Histórico carregado!");

    rolarParaFinal();
}


const agora = new Date();

console.log(agora.toLocaleDateString("pt-BR"));
// localStorage.removeItem("historico");//
mostrarHistorico();

function rolarParaFinal() {
    const caixaDerolagem = document.querySelector(".historico-container");
    caixaDerolagem.scrollTop = caixaDerolagem.scrollHeight;
}