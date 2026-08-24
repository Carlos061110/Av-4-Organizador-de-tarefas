# AV04 - Organizador de Tarefas e Eventos

Sistema web feito para organizar tarefas do dia a dia, trabalhos e compromissos. O projeto usa HTML, CSS e JavaScript no front-end, conectado com um servidor Node.js e Express no back-end, salvando os dados em um arquivo JSON.

## Como rodar o projeto

1. Baixe ou clone este repositorio
2. Abra a pasta no terminal
3. Instale os pacotes necessarios:
   npm install
4. Inicie o servidor:
   node server.js
5. Abra no navegador:
   http://localhost:3000

## Estrutura de arquivos

- server.js: codigo do servidor Node.js com as rotas
- tarefas.json: arquivo que guarda as tarefas
- package.json: dependencias do Node
- public/index.html: tela do sistema com formulario e lista
- public/style.css: estilo e cores das tarefas por prioridade
- public/script.js: funcoes do front-end que chamam a API
