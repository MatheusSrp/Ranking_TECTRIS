let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

let editando = null;

function salvarLocalStorage(){
    localStorage.setItem("ranking", JSON.stringify(ranking));
}

function renderizarRanking(){

    ranking.sort((a,b) => b.pontuacao - a.pontuacao);

    const body = document.getElementById("rankingBody");

    body.innerHTML = "";

    ranking.forEach((jogador,index)=>{

        let classe = "";

        if(index === 0) classe = "posicao1";
        else if(index === 1) classe = "posicao2";
        else if(index === 2) classe = "posicao3";

        body.innerHTML += `
        <tr>
            <td class="${classe}">
                ${index + 1}º
            </td>

            <td>${jogador.nome}</td>

            <td>${jogador.pontuacao}</td>

            <td>
                <button class="editar"
                    onclick="editarJogador(${index})">
                    Editar
                </button>

                <button class="excluir"
                    onclick="excluirJogador(${index})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });

    salvarLocalStorage();
}

function salvarJogador(){

    const nome = document.getElementById("nome").value.trim();
    const pontuacao = Number(document.getElementById("pontuacao").value);

    if(nome === "" || pontuacao <= 0){
        alert("Preencha os campos.");
        return;
    }

    if(editando !== null){

        ranking[editando] = {
            nome,
            pontuacao
        };

        editando = null;

    }else{

        ranking.push({
            nome,
            pontuacao
        });
    }

    document.getElementById("nome").value = "";
    document.getElementById("pontuacao").value = "";

    renderizarRanking();
}

function editarJogador(index){

    document.getElementById("nome").value =
        ranking[index].nome;

    document.getElementById("pontuacao").value =
        ranking[index].pontuacao;

    editando = index;
}

function excluirJogador(index){

    if(confirm("Deseja remover este jogador?")){

        ranking.splice(index,1);

        renderizarRanking();
    }
}

renderizarRanking();