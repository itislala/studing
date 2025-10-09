let tarefas = []
function adicionarTarefa() 
{   
    const inputTarefa = document.getElementById("inputTarefa")
    //se usa const ↑ pois o valor não muda 
    let tarefa = inputTarefa.value.trim()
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
    for(let i = 0; i<tarefas.length; i++)
        {
            let novaTarefa = document.createElement("li")
            novaTarefa.textContent = tarefas[i]

            //Botão de editar
            let btEditar = document.createElement("button")
            btEditar.className = "editar"
            btEditar.textContent = "Editar"
            btEditar.onclick = () => editarTarefa(i)

            //Botão de remover
            let btRemover = document.createElement("button")
            btRemover.className = "remover"
            btRemover.textContent = "X"
            btRemover.onclick = () => removerTarefa(i)
            
            novaTarefa.appendChild(btRemover)
            novaTarefa.appendChild(btEditar)
            listaTarefas.appendChild(novaTarefa)
        }

    
}
function removerTarefa(i)
{
    tarefas.splice(i, 1)
    renderizarTarefas()
}
function editarTarefa(i)
{
    let tarefaEditada = prompt("Edite a tarefa")
    if (tarefaEditada.trim !== "")
        {
            tarefas[i] = tarefaEditada
            renderizarTarefas()
        }
    
}
