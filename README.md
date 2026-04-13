# 🚀 Backend Node.js com Docker, MySQL e MongoDB

![Node.js](https://img.shields.io/badge/Node.js-18-green)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-brightgreen)
![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)

---

## 📌 Sobre o Projeto

Este projeto é uma API backend desenvolvida em **Node.js**, utilizando **Docker Compose** para orquestração de containers e integração de dois bancos de dados:

- 🗄 MySQL (relacional)
- 🍃 MongoDB (não relacional)

O sistema foi estruturado com **arquitetura em camadas (Layered Architecture)**, garantindo organização e escalabilidade.

---

## 🎯 Objetivo

Criar uma API REST completa com:

- CRUD de usuários (MySQL)
- CRUD de produtos (MongoDB)
- Integração entre múltiplos bancos de dados
- Ambiente totalmente containerizado com Docker

---

## 🧰 Tecnologias Utilizadas

Node.js, Express, Sequelize, Mongoose, MySQL, MongoDB, Docker, Docker Compose e JavaScript ES6+

---

## 🏗 Arquitetura do Projeto

src/
├── config → Configuração dos bancos de dados
├── controllers → Controle das requisições HTTP
├── services → Regras de negócio
├── repositories → Acesso aos dados
├── models → Modelos do sistema
├── routes → Rotas da API
└── app.js → Inicialização da aplicação

---

## 🐳 Docker Compose

O projeto sobe três containers:

- Node.js (API backend)
- MySQL (banco relacional)
- MongoDB (banco não relacional)

### ▶️ Executar o projeto:

docker-compose up --build

---

## 📦 Funcionalidades

### 👤 Usuários (MySQL)
- Criar usuário
- Listar usuários
- Atualizar usuário
- Deletar usuário

### 📦 Produtos (MongoDB)
- Criar produto
- Listar produtos
- Atualizar produto
- Deletar produto

---

## 🌐 Endpoints da API

### Usuários
GET    /users
POST   /users
PUT    /users/:id
DELETE /users/:id

### Produtos
GET    /products
POST   /products
PUT    /products/:id
DELETE /products/:id

---

## 🧪 Testes da API

A API foi testada utilizando:

- Hoppscotch
- Postman / Insomnia
- curl no terminal
- Logs do Docker

---

## ▶️ Como Executar o Projeto

1. Clonar o repositório:
git clone https://github.com/Thiagomdasilva/backend-node-docker.git

2. Entrar na pasta:
cd backend-node-docker

3. Subir os containers:
docker-compose up --build

4. Acessar a API:
http://localhost:3000

---

## 👨‍💻 Autor

Thiago Marinho  
📧 Email: marinho.silva2017@hotmail.com