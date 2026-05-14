# Vue Produtos 📦

Sistema completo de **Cadastro e Gestão de Produtos** com CRUD full-stack, banco de dados MySQL via Docker, e interface Vue 3 moderna.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Vue 3 + Composition API + Pinia + Vue Router |
| Backend | Node.js + Express + Express-Validator |
| Banco de Dados | MySQL 8.0 (via Docker) |
| Admin DB | phpMyAdmin |

## Funcionalidades

- ✅ **CRUD completo** de produtos e categorias
- ✅ **Modais com Teleport** do Vue.js (renderizados fora da hierarquia)
- ✅ **Validação de formulários** em tempo real (client + server)
- ✅ **Pinia** com Composition API para gerenciamento de estado
- ✅ **Busca e filtros** com debounce
- ✅ **Paginação** de produtos
- ✅ **Visualização** em grade ou tabela
- ✅ **Notificações Toast** (Teleport) para feedback
- ✅ **Dashboard** com KPIs e gráficos de barras
- ✅ **Persistência** total no MySQL via Docker

## Como rodar

### 1. Subir o banco de dados com Docker

```bash
cd vue-produtos
docker-compose up -d
```

Aguarde o MySQL inicializar (~30s). O banco é criado automaticamente com dados de exemplo.

- **phpMyAdmin**: http://localhost:8080

### 2. Backend (API REST)

```bash
cd backend
npm install
npm run dev
```

API rodando em: http://localhost:3001

### 3. Frontend (Vue)

```bash
cd frontend
npm install
npm run dev
```

App rodando em: http://localhost:5173

## Estrutura

```
vue-produtos/
├── docker-compose.yml          # MySQL + phpMyAdmin
├── backend/
│   ├── server.js               # Express app
│   ├── database/
│   │   ├── connection.js       # Pool MySQL2
│   │   └── init.sql            # Schema + seed data
│   ├── routes/                 # Rotas da API
│   ├── controllers/            # Lógica de negócio
│   └── middlewares/            # Validação + erros
└── frontend/
    └── src/
        ├── stores/             # Pinia (products, categories, ui)
        ├── composables/        # useForm, useToast
        ├── components/         # ProductModal, CategoryModal (Teleport)
        └── views/              # Home, Products, Categories
```

## API Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /api/products | Listar produtos (paginado + filtros) |
| POST | /api/products | Criar produto |
| PUT | /api/products/:id | Atualizar produto |
| DELETE | /api/products/:id | Excluir produto |
| GET | /api/categories | Listar categorias |
| POST | /api/categories | Criar categoria |
| PUT | /api/categories/:id | Atualizar categoria |
| DELETE | /api/categories/:id | Excluir categoria |
| GET | /api/dashboard/stats | Estatísticas gerais |
