let tarefas = []
function adicionarTarefa() 
{   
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
            tarefas.push(tarefa)
            renderizarTarefas()
                
        }
    inputTarefa.value = ""
        
}
function renderizarTarefas()
{
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML =""
    let i = 0
    for(i; i<tarefas.length; i++)
        {
            let novaTarefa = document.createElement("li")
            novaTarefa.textContent = tarefas[i]
            listaTarefas.appendChild(novaTarefa)
        }

    
}
