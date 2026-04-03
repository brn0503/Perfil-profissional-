const btnEditar = document.getElementById("btnEditar");
const menu = document.getElementById("menuEdicao");

const btnNome = document.getElementById("btnNome");
const btnCor = document.getElementById("btnCor");
const btnDescricao = document.getElementById("btnDescricao");


    // Mostrar / esconder menu
    btnEditar.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    });

    // Mudar nome
    btnNome.addEventListener("click", () => {
    const novoNome = document.getElementById("inputNome").value;
    document.getElementById("nome").textContent = novoNome;
    alert("Nome atualizado!");
    });

    // Mudar cor
    btnCor.addEventListener("click", () => {
    const novaCor = document.getElementById("inputCor").value;
    document.getElementById("fotoPerfil").style.backgroundColor = novaCor;
    alert("Cor alterada!");
    });


    // Mudar descrição
    btnDescricao.addEventListener("click", () => {
    const novaDescricao = document.getElementById("inputDescricao").value;
    document.getElementById("descricao").textContent = novaDescricao;
    alert("Descrição atualizada!");
    });