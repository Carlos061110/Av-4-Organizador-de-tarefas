const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const categoriasValidas = ['Estudo', 'Trabalho', 'Pessoal', 'Evento', 'Outro'];
const prioridadesValidas = ['Baixa', 'Média', 'Alta'];

app.post('/tarefas', (req, res) => {
  const novaTarefa = req.body;

  if (!novaTarefa.titulo || !novaTarefa.data || !novaTarefa.categoria || !novaTarefa.prioridade) {
    return res.status(400).send('Campos obrigatórios ausentes.');
  }

  if (!categoriasValidas.includes(novaTarefa.categoria)) {
    return res.status(400).send('Categoria inválida.');
  }

  if (!prioridadesValidas.includes(novaTarefa.prioridade)) {
    return res.status(400).send('Prioridade inválida.');
  }

  fs.readFile('tarefas.json', 'utf-8', (err, data) => {
    let tarefas = [];

    if (!err && data.length > 0) {
      tarefas = JSON.parse(data);
    }

    const tarefa = {
      id: tarefas.length > 0 ? tarefas[tarefas.length - 1].id + 1 : 1,
      titulo: novaTarefa.titulo,
      descricao: novaTarefa.descricao,
      data: novaTarefa.data,
      horario: novaTarefa.horario,
      categoria: novaTarefa.categoria,
      prioridade: novaTarefa.prioridade,
      concluida: false
    };

    tarefas.push(tarefa);

    fs.writeFile('tarefas.json', JSON.stringify(tarefas, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Erro ao salvar no arquivo');
      }
      res.status(201).json(tarefa);
    });
  });
});

app.get('/tarefas', (req, res) => {
  fs.readFile('tarefas.json', 'utf-8', (err, data) => {
    if (err) {
      return res.status(500).send('Erro ao ler o arquivo');
    }

    const tarefas = data ? JSON.parse(data) : [];
    res.json(tarefas);
  });
});

app.put('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);

  fs.readFile('tarefas.json', 'utf-8', (err, data) => {
    if (err) {
      return res.status(500).send('Erro ao ler o arquivo');
    }

    let tarefas = JSON.parse(data);

    tarefas = tarefas.map(tarefa => {
      if (tarefa.id === id) {
        tarefa.concluida = true;
      }
      return tarefa;
    });

    fs.writeFile('tarefas.json', JSON.stringify(tarefas, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Erro ao atualizar o arquivo');
      }
      res.status(200).send('Tarefa atualizada com sucesso');
    });
  });
});

app.delete('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);

  fs.readFile('tarefas.json', 'utf-8', (err, data) => {
    if (err) {
      return res.status(500).send('Erro ao ler o arquivo');
    }

    let tarefas = JSON.parse(data);
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);

    fs.writeFile('tarefas.json', JSON.stringify(tarefas, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Erro ao salvar o arquivo');
      }
      res.status(200).send('Tarefa removida com sucesso');
    });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
