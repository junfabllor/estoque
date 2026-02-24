# Sistema de Estoque

Sistema simples de cadastro de estoque com backend em C# (ASP.NET Core) e frontend em HTML/CSS/JavaScript.

## Estrutura do Projeto

```
├── Backend/          # API REST em ASP.NET Core
│   ├── Controllers/  # ProdutosController
│   ├── Models/       # Modelo Produto
│   └── Data/         # DbContext com Entity Framework
└── Frontend/         # Interface web
    ├── index.html
    ├── style.css
    └── app.js
```

## Como Executar

### Backend (API)

1. Navegue até a pasta Backend:
```cmd
cd Backend
```

2. Execute a API:
```cmd
dotnet run --urls "http://localhost:5000"
```

A API estará disponível em: http://localhost:5000

O banco de dados SQLite (estoque.db) será criado automaticamente na primeira execução.

### Frontend

1. Abra o arquivo `Frontend/index.html` diretamente no navegador
   - Ou use um servidor local como Live Server (VS Code)

## Funcionalidades

- ✅ Cadastrar produtos (nome, descrição, quantidade, preço)
- ✅ Listar todos os produtos
- ✅ Editar produtos existentes
- ✅ Excluir produtos
- ✅ Persistência em banco de dados SQLite
- ✅ Interface responsiva e intuitiva

## Tecnologias

- Backend: ASP.NET Core 9.0, C#, Entity Framework Core
- Frontend: HTML5, CSS3, JavaScript (Vanilla)
- Banco de Dados: SQLite

## API Endpoints

- `GET /api/produtos` - Lista todos os produtos
- `GET /api/produtos/{id}` - Busca produto por ID
- `POST /api/produtos` - Cria novo produto
- `PUT /api/produtos/{id}` - Atualiza produto
- `DELETE /api/produtos/{id}` - Remove produto
