# 🚀 Backend Node.js com Docker, MySQL e MongoDB

## 📌 Sobre o Projeto

Este projeto é uma API backend desenvolvida em Node.js, utilizando Docker Compose para orquestração de containers e integração de dois bancos de dados simultâneos: MySQL (relacional) e MongoDB (não relacional). A aplicação foi estruturada com foco em boas práticas de desenvolvimento, utilizando arquitetura em camadas (Layered Architecture).

## 🎯 Objetivo

Implementar uma API REST completa com CRUD de usuários utilizando MySQL e CRUD de produtos utilizando MongoDB, além de demonstrar integração entre múltiplos bancos de dados e uso de Docker para ambiente containerizado.

## 🧰 Tecnologias Utilizadas

Node.js, Express, Sequelize, MySQL, Mongoose, MongoDB, Docker, Docker Compose e JavaScript ES6+.

## 🏗 Arquitetura do Projeto

O projeto segue arquitetura em camadas com separação de responsabilidades:

src/
config → configuração dos bancos de dados
controllers → controle das requisições HTTP
services → regras de negócio
repositories → acesso aos bancos de dados
models → definição dos modelos
routes → definição das rotas
app.js → inicialização da aplicação

## 🐳 Docker Compose

O projeto sobe três containers simultaneamente:
- Node.js (API backend)
- MySQL (banco relacional)
- MongoDB (banco não relacional)

Para executar o projeto:
docker-compose up --build

## 📦 Funcionalidades

### Usuários (MySQL)
- Criar usuário
- Listar usuários
- Atualizar usuário
- Deletar usuário

### Produtos (MongoDB)
- Criar produto
- Listar produtos
- Atualizar produto
- Deletar produto

## 🌐 Endpoints da API

Usuários:
GET /users
POST /users
PUT /users/:id
DELETE /users/:id

Produtos:
GET /products
POST /products
PUT /products/:id
DELETE /products/:id

## 🧪 Testes da API

A API foi testada utilizando Hoppscotch, curl no terminal e logs do Docker para validação das operações CRUD.

## ▶️ Como Executar o Projeto

1. Clonar o repositório:
git clone https://github.com/Thiagomdasilva/backend-node-docker.git

2. Acessar a pasta:
cd backend-node-docker

3. Subir os containers:
docker-compose up --build

4. Acessar a API:
http://localhost:3000

## 👨‍💻 Autor

Thiago Marinho
Email: marinho.silva2017@hotmail.com