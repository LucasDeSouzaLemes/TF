# TF03 - Sistema de Blog Multi-Container

## Aluno

- **Nome:** Lucas de Souza Lemes
- **RA:** 6324582
- **Curso:** Análise e Desenvolvimento de Sistemas

## Arquitetura

- **Nginx Proxy:** Load balancer e proxy reverso
- **Frontend:** Interface web (HTML/CSS/JS)
- **Backend:** API REST (Python/Flask)
- **Database:** MySQL 8.0 com persistência

## Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados

### Execução

```bash
# Clone o repositório
git clone https://github.com/LucasDeSouzaLemes/TF.git
cd TF03

# Subir todos os serviços
docker-compose up -d --build

# Verificar status
docker-compose ps

# Acessar aplicação
# Frontend: http://localhost
# API: http://localhost/api/posts
```

## Funcionalidades

✅ Listar posts existentes  
✅ Visualizar post individual  
✅ Criar novo post  
✅ Editar post existente  
✅ Deletar post

## Endpoints da API

- **GET** `/health` - Health check da API
- **GET** `/api/posts` - Lista todos os posts
- **POST** `/api/posts` - Cria novo post
- **GET** `/api/posts/:id` - Obtém post específico
- **PUT** `/api/posts/:id` - Atualiza post
- **DELETE** `/api/posts/:id` - Remove post

## Comandos Úteis

```bash
# Ver logs de todos os serviços
docker-compose logs -f

# Ver logs de serviço específico
docker-compose logs -f backend

# Parar todos os serviços
docker-compose down

# Parar e remover volumes
docker-compose down -v

# Reconstruir containers
docker-compose up -d --build

# Ver status dos containers
docker-compose ps

# Executar comando no container
docker-compose exec backend bash
```

## Persistência

- **Dados do banco:** Volume `blog-data`
- **Logs do Nginx:** Volume `nginx-logs`
- **Dados sobrevivem** a restart dos containers

## Estrutura do Projeto

```
TF03/
├── README.md
├── docker-compose.yml
├── nginx/
│   └── nginx.conf
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── post.html
│   ├── novo-post.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── backend/
│   ├── Dockerfile
│   ├── app.py
│   ├── requirements.txt
│   └── models/
├── database/
│   ├── init.sql
│   └── schema.sql
└── docs/
    ├── api.md
    └── architecture.md
```

## Tecnologias Utilizadas

- **Docker & Docker Compose** - Orquestração de containers
- **Nginx** - Proxy reverso e load balancer
- **Python 3.9 + Flask** - Backend API REST
- **MySQL 8.0** - Banco de dados relacional
- **HTML5/CSS3/JavaScript** - Frontend

## Testes

### Teste de Comunicação

```bash
# Testar API diretamente
curl http://localhost/api/posts

# Testar health check
curl http://localhost/api/health

# Criar post via API
curl -X POST http://localhost/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste","content":"Conteúdo de teste","author":"Admin"}'
```

### Teste de Persistência

```bash
# Criar post
curl -X POST http://localhost/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste Persistência","content":"Dados devem persistir","author":"Tester"}'

# Reiniciar containers
docker-compose restart

# Verificar se post ainda existe
curl http://localhost/api/posts
```

## Troubleshooting

### Containers não sobem

```bash
# Verificar logs
docker-compose logs

# Verificar portas em uso
netstat -ano | findstr :80
```

### Banco de dados não conecta

```bash
# Verificar health do database
docker-compose ps

# Ver logs do database
docker-compose logs database

# Acessar MySQL diretamente
docker-compose exec database mysql -u bloguser -pblogpass blogdb
```

### Frontend não carrega

```bash
# Verificar logs do nginx
docker-compose logs nginx-proxy

# Verificar logs do frontend
docker-compose logs frontend
```

## Validação

```bash
# Teste completo
docker-compose up -d --build
curl http://localhost/api/posts
docker-compose down
```

## Dicas

- Teste comunicação entre containers
- Use healthchecks em todos os serviços
- Implemente tratamento de erros na API
- Documente cada endpoint da API
- Teste persistência reiniciando containers

## Critérios de Avaliação

### Orquestração
- [x] Docker Compose funcional
- [x] 4 serviços rodando corretamente
- [x] Rede personalizada configurada
- [x] Dependências entre serviços
- [x] Healthchecks implementados

### Funcionalidade
- [x] Frontend acessível via Nginx
- [x] API REST funcionando
- [x] CRUD de posts completo
- [x] Persistência de dados

### Qualidade Técnica
- [x] Comunicação inter-container
- [x] Volumes configurados corretamente
- [x] Documentação da API

## Licença

Este projeto foi desenvolvido para fins acadêmicos.
