# To-Do List

WebApp simples feito para criação de tarefas.

## Diferenciais

- Dois modos de visualização (Lista e Kanban)
- Dark e Light Mode
- Criação de novas tabelas de tarefas

## Tecnologias utilizadas

### Front-end

- Vue 3
- Vite

### Back-end

- Node.js
- Express
- Prisma

### Banco De Dados

- Postgresql
- Docker

## Pré-requisitos

Primeiro, verifique se está instalado os items:

- [Node.js 22](https://nodejs.org/pt/download)
- [Docker 28](https://www.docker.com/products/docker-desktop/)

## Configuração do Banco de Dados

Para facilitar a intalação do projeto, não foi utilizado `.env`.

Entre na pasta BA-Backend e execute o docker compose para iniciar o database.

```bash
cd BA-Backend
docker-compose up -d
```

Verifique no seu docker se foi criado corretamente na porta `5432`.

## Rodando o BackEnd

1. Abra a pasta do backend:

```bash
cd BA-Backend
```

2. Instale as dependências:

```bash
npm i
```

3. Crie as tabelas no postgresql:

```bash
npx prisma migrate dev --name create_tables
```

4. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

## Rodando o frontend

1. Em outro terminal, abra a pasta do frontend:

```bash
cd BA-Frontend
```

2. Instale as dependências:

```bash
npm i
```

3. Execute o frontend:

```bash
npm run dev
```
