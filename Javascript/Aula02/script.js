function adicionarTarefa() 
    {
        // - - - valor do input  - - -
    const inputTarefa = document.getElementById("inputTarefa")
    //se usa const ↑ pois o valor não muda 
    let tarefa = inputTarefa.value
    const mensagem = document.getElementById("mensagem")
        
    // - - - Mensagem da tarefa - - -
    if (tarefa == "")
        {
        let msgErro = "Não há tarefa adicionada";
        mensagem.textContent = msgErro;
        }
    else
        {
        let msgSucesso = "Tarefa adicionada com sucesso!";
        mensagem.textContent = msgSucesso;
            // - - - puxando as informações do input  - - -
        const listaTarefas = document.getElementById("listaTarefas")
        let novaTarefa = document.createElement("li")
            // - - - adicionando a informação na lista - - -
        novaTarefa.textContent = tarefa
        listaTarefas.appendChild(novaTarefa)
            // - - - limpando o input - - -
        inputTarefa.value = ""
        }
        
    
    }
