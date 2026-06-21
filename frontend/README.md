# 📦 Sistema Full Stack com React, Node.js e Docker

Este projeto consiste em uma aplicação full stack com autenticação JWT, CRUD de recursos e integração entre frontend e backend, utilizando React no frontend, Node.js/Express no backend e Docker para orquestração dos serviços.

---

## 🚀 Tecnologias utilizadas

### Backend
- Node.js
- Express
- JWT (jsonwebtoken)
- CORS
- Nodemon

### Frontend
- React
- React Router DOM
- Axios
- Tailwind CSS
- Vite

### Infraestrutura
- Docker
- Docker Compose

---

## 📁 Estrutura do projeto
P2_F2/
│
├── backend/
│ ├── src/
│ ├── server.js
│ └── Dockerfile
│
├── frontend/
│ ├── src/
│ ├── Dockerfile
│
├── docker-compose.yml
└── README.md


---

## 🔐 Autenticação

O sistema utiliza autenticação via JWT.

### Usuário de teste:
Email: admin@test.com
Senha: 123


Após o login, o token JWT é armazenado no `localStorage` e utilizado automaticamente nas requisições protegidas.

---

## 📌 Funcionalidades

### Backend
- Login com geração de JWT
- Middleware de autenticação
- Proteção de rotas
- CRUD de:
  - Usuários
  - Motos
  - Marcas de roupas

### Frontend
- Tela de login
- Armazenamento de token
- Rotas protegidas
- Interface para CRUD completo
- Consumo de API REST

---

## 🔄 Integração Frontend + Backend

- Comunicação via Axios
- Base URL configurada no frontend: http://localhost:3000
- Token enviado automaticamente via header: Authorization: Bearer <token>

---

## 🐳 Como executar o projeto com Docker

### 1. Clonar o repositório

git clone <URL_DO_REPOSITORIO>
cd P2_F2

---

### 2. Executar com Docker Compose

docker-compose up --build

---

### 3. Acessar a aplicação

- Frontend: http://localhost:5173
- Backend: http://localhost:3000


---

## 📌 Observações

- O backend deve estar rodando para o frontend funcionar corretamente
- O login é obrigatório para acessar rotas protegidas
- O token JWT expira após o tempo definido no backend
- O projeto foi desenvolvido com foco em arquitetura limpa e separação de responsabilidades

---

## 🧠 Arquitetura

O sistema segue uma arquitetura simples de separação:

- Frontend (React) → Interface do usuário
- Backend (Express) → API REST
- JWT → Autenticação e segurança
- Docker → Padronização de execução

---

## 👨‍💻 Autor

Projeto desenvolvido para atividade acadêmica de integração full stack com autenticação, CRUD e containerização.