# 📝 Aplicacao-de-tarefas React

Projeto desenvolvido em React para gerenciamento de tarefas, utilizando React Router, Context API, Hooks e persistência com localStorage.

---

# 📚 Sobre o Projeto

Esta aplicação permite ao usuário:

- ➕ Adicionar tarefas
- 📋 Visualizar tarefas
- ✏️ Editar tarefas
- ❌ Excluir tarefas
- 💾 Persistir dados no localStorage

O projeto foi desenvolvido com foco na prática de:

- React Hooks
- Context API
- React Router
- Gerenciamento de estado global
- Componentização
- Persistência de dados

---

# 🚀 Tecnologias Utilizadas

- React
- React Router DOM
- JavaScript
- HTML5
- CSS3
- Context API
- localStorage

---

# 📂 Estrutura do Projeto

```txt
src/
│
├── components/
│   ├── TaskForm.js
│   └── TaskList.js
│
├── context/
│   └── TaskContext.js
│
├── pages/
│   ├── Home.js
│   └── AddTask.js
│
├── App.js
└── index.js
```

---

# ⚙️ Funcionalidades

## ✅ CRUD de tarefas

A aplicação possui operações completas de CRUD:

- Criar tarefa
- Ler tarefas
- Atualizar tarefa
- Excluir tarefa

---

# 🔄 Persistência de Dados

As tarefas são armazenadas no navegador utilizando:

```javascript
localStorage;
```

Assim, os dados permanecem salvos mesmo após atualizar ou fechar a aplicação.

---

# 🧠 Conceitos Aplicados

## React Router

Utilizado para navegação entre páginas:

- Home
- Adicionar Tarefa

---

## Context API

Responsável pelo gerenciamento global das tarefas.

---

## Hooks

### useState

Gerenciamento de estado local.

### useEffect

Persistência e carregamento de dados.

### useContext

Consumo do contexto global.

---

# ▶️ Como Executar o Projeto

## 1. Clone o repositório

```bash
git clone <url-do-repositorio>
```

---

## 2. Acesse a pasta do projeto

```bash
cd aplicacao-de-tarefas
```

---

## 3. Instale as dependências

```bash
npm install
```

---

## 4. Execute a aplicação

```bash
npm start
```

---

# 🖥️ Aplicação em Execução

O projeto será executado em:

```txt
http://localhost:3000
```

---

# 📦 Build de Produção

Para gerar a build:

```bash
npm run build
```

---

# 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para praticar:

- Estruturação de aplicações React
- Gerenciamento de estado global
- Navegação entre páginas
- Manipulação de listas
- Persistência de dados no navegador

---

# 📖 Aprendizados

Durante o desenvolvimento foram praticados conceitos importantes do ecossistema React, como:

- Componentização
- Fluxo de dados
- Hooks
- Context API
- React Router
- Organização de pastas
- CRUD completo

---

# 👨‍💻 Autor

Projeto desenvolvido por Phillip Eduardo Pimenta Forte para fins de estudo e certificação no curso DevStart.
