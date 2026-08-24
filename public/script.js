const formTarefa = document.getElementById('form-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const filtroStatus = document.getElementById('filtro-status');
const filtroCategoria = document.getElementById('filtro-categoria');

async function carregarTarefas() {
  try {
    const resposta = await fetch('/tarefas');
    let tarefas = await resposta.json();

    if (!Array.isArray(tarefas)) {
      tarefas = [];
    }

    const statusSelecionado = filtroStatus.value;
    if (statusSelecionado === 'Pendentes') {
      tarefas = tarefas.filter(tarefa => !tarefa.concluida);
    } else if (statusSelecionado === 'Concluídas') {
      tarefas = tarefas.filter(tarefa => tarefa.concluida);
    }

    const categoriaSelecionada = filtroCategoria.value;
    if (categoriaSelecionada !== 'Todas') {
      tarefas = tarefas.filter(tarefa => tarefa.categoria === categoriaSelecionada);
    }

    tarefas.sort((a, b) => new Date(a.data) - new Date(b.data));

    listaTarefas.innerHTML = '';

    tarefas.forEach(tarefa => {
      const card = document.createElement('div');
      const classePrioridade = `prioridade-${tarefa.prioridade ? tarefa.prioridade.toLowerCase() : 'baixa'}`;
      card.className = `card-tarefa ${classePrioridade} ${tarefa.concluida ? 'tarefa-concluida' : ''}`;

      const statusTexto = tarefa.concluida ? 'Concluída' : 'Pendente';

      card.innerHTML = `
        <h3>${tarefa.titulo}</h3>
        <p><strong>Descrição:</strong> ${tarefa.descricao || ''}</p>
        <p><strong>Data/Hora:</strong> ${tarefa.data || ''} - ${tarefa.horario || ''}</p>
        <p><strong>Categoria:</strong> ${tarefa.categoria}</p>
        <p><strong>Prioridade:</strong> ${tarefa.prioridade}</p>
        <p><strong>Status:</strong> ${statusTexto}</p>
        ${!tarefa.concluida ? `<button onclick="concluirTarefa(${tarefa.id})">Concluir</button>` : ''}
        <button onclick="deletarTarefa(${tarefa.id})">Excluir</button>
      `;

      listaTarefas.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao carregar tarefas:", erro);
  }
}

async function concluirTarefa(id) {
  await fetch(`/tarefas/${id}`, {
    method: 'PUT'
  });

  carregarTarefas();
}

async function deletarTarefa(id) {
  await fetch(`/tarefas/${id}`, {
    method: 'DELETE'
  });

  carregarTarefas();
}

formTarefa.addEventListener('submit', async (event) => {
  event.preventDefault();

  const novaTarefa = {
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    data: document.getElementById('data').value,
    horario: document.getElementById('horario').value,
    categoria: document.getElementById('categoria').value,
    prioridade: document.getElementById('prioridade').value
  };

  await fetch('/tarefas', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(novaTarefa)
  });

  formTarefa.reset();
  carregarTarefas();
});

filtroStatus.addEventListener('change', carregarTarefas);
filtroCategoria.addEventListener('change', carregarTarefas);

carregarTarefas();