function adicionarTarefa() 
    {
        // - - - Mensagem da tarefa adicionada - - -
    let mensagem = "Tarefa adicionada com sucesso!"; 
    let inputTarefa = document.getElementById("inputTarefa")
    document.getElementById("mensagem").textContent = mensagem;
        // - - - puxando as informações do input  - - -
    let tarefa = inputTarefa.value
    let listaTarefas = document.getElementById("listaTarefas")
    let novaTarefa = document.createElement("li")
        // - - - adicionando a informação na lista - - -
    novaTarefa.textContent = tarefa
    listaTarefas.appendChild(novaTarefa)
        // - - - limpando o input - - -
    inputTarefa.value = ""
    }
