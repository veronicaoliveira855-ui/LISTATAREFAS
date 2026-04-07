// função adicionar tarefa
function adicionarTarefa() {
    const inputTarefa = document.getElementById('inputTarefa');
    const tarefa = inputTarefa.value.trim();
    const mensagem = document.getElementById('mensagem');

    if (tarefa === '') {
        mensagem.textContent = 'Por favor, digite uma tarefa.';
        return;
    }

    const listaTarefas = document.getElementById('listaTarefas');
    const li = document.createElement('li');
    const textoSpan = document.createElement('span');
    textoSpan.textContent = tarefa;

    const botaoEditar = document.createElement('button');
    botaoEditar.textContent = 'Editar';
    botaoEditar.className = 'editar';

    const botaoExcluir = document.createElement('button');
    botaoExcluir.textContent = 'X';
    botaoExcluir.className = 'remover';

    function restaurarTarefa() {
        li.innerHTML = '';
        li.appendChild(textoSpan);
        li.appendChild(botaoEditar);
        li.appendChild(botaoExcluir);
    }

    function iniciarEdicao() {
        const inputEdicao = document.createElement('input');
        inputEdicao.type = 'text';
        inputEdicao.value = textoSpan.textContent;
        inputEdicao.className = 'input-edicao';

        const botaoSalvar = document.createElement('button');
        botaoSalvar.textContent = 'Salvar';
        botaoSalvar.className = 'editar';

        const botaoCancelar = document.createElement('button');
        botaoCancelar.textContent = 'Cancelar';
        botaoCancelar.className = 'remover';

        botaoSalvar.onclick = function() {
            const novoTexto = inputEdicao.value.trim();
            if (novoTexto === '') {
                mensagem.textContent = 'A tarefa não pode ficar vazia.';
                return;
            }
            textoSpan.textContent = novoTexto;
            restaurarTarefa();
            mensagem.textContent = 'Tarefa editada com sucesso.';
        };

        botaoCancelar.onclick = function() {
            restaurarTarefa();
            mensagem.textContent = '';
        };

        li.innerHTML = '';
        li.appendChild(inputEdicao);
        li.appendChild(botaoSalvar);
        li.appendChild(botaoCancelar);
        li.appendChild(botaoExcluir);
    }

    botaoEditar.onclick = iniciarEdicao;
    botaoExcluir.onclick = function() {
        listaTarefas.removeChild(li);
        mensagem.textContent = 'Tarefa excluída com sucesso.';
    };

    restaurarTarefa();
    listaTarefas.appendChild(li);
    inputTarefa.value = '';
    mensagem.textContent = '';
}

function limparTarefa() {
    const listaTarefas = document.getElementById('listaTarefas');
    const mensagem = document.getElementById('mensagem');
    listaTarefas.innerHTML = '';
    mensagem.textContent = 'Todas as tarefas foram apagadas.';
}

