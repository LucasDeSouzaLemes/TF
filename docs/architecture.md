# Arquitetura do Sistema

## Visão Geral

O sistema é composto por 4 containers Docker orquestrados via Docker Compose:

```
┌─────────────────────────────────────────────┐
│           Cliente (Navegador)               │
└──────────────────┬──────────────────────────┘
                   │ HTTP :80
                   ▼
┌─────────────────────────────────────────────┐
│         Nginx Proxy (Load Balancer)         │
│              nginx:alpine                   │
└──────┬──────────────────────────┬───────────┘
       │                          │
       │ :3000                    │ :5000
       ▼                          ▼
┌──────────────┐          ┌──────────────────┐
│   Frontend   │          │     Backend      │
│ nginx:alpine │          │   Python/Flask   │
│  HTML/CSS/JS │          │    REST API      │
└──────────────┘          └────────┬─────────┘
                                   │ :3306
                                   ▼
                          ┌──────────────────┐
                          │     Database     │
                          │    MySQL 8.0     │
                          │  Volume: blog-data│
                          └──────────────────┘
```

## Componentes

### 1. Nginx Proxy
- **Imagem:** nginx:alpine
- **Porta:** 80 (exposta)
- **Função:** Load balancer e proxy reverso
- **Rotas:**
  - `/` → Frontend (porta 3000)
  - `/api/` → Backend (porta 5000)
- **Volumes:**
  - `nginx-logs` para logs persistentes

### 2. Frontend
- **Build:** ./frontend/Dockerfile
- **Porta:** 3000 (interna)
- **Tecnologias:** HTML5, CSS3, JavaScript (Vanilla)
- **Páginas:**
  - `index.html` - Lista de posts
  - `post.html` - Visualização de post individual
  - `novo-post.html` - Formulário de criação
- **Healthcheck:** wget em http://localhost:3000

### 3. Backend
- **Build:** ./backend/Dockerfile
- **Porta:** 5000 (interna)
- **Tecnologias:** Python 3.9, Flask, Flask-CORS
- **Endpoints:**
  - GET /health
  - GET /api/posts
  - GET /api/posts/:id
  - POST /api/posts
  - PUT /api/posts/:id
  - DELETE /api/posts/:id
- **Healthcheck:** wget em http://localhost:5000/health

### 4. Database
- **Imagem:** mysql:8.0
- **Porta:** 3306 (interna)
- **Credenciais:**
  - Root: rootpass
  - User: bloguser
  - Password: blogpass
  - Database: blogdb
- **Volume:** blog-data (persistente)
- **Inicialização:** init.sql com dados de exemplo
- **Healthcheck:** mysqladmin ping

## Rede

- **Nome:** blog-network
- **Driver:** bridge
- **Isolamento:** Todos os containers na mesma rede privada
- **Comunicação:** Por nome de serviço (DNS interno)

## Volumes

### blog-data
- **Tipo:** Named volume
- **Montagem:** /var/lib/mysql
- **Função:** Persistência dos dados do MySQL
- **Sobrevive:** Restart e recreação de containers

### nginx-logs
- **Tipo:** Named volume
- **Montagem:** /var/log/nginx
- **Função:** Logs do proxy reverso

## Dependências

```
nginx-proxy
  ├── depends_on: frontend
  └── depends_on: backend

frontend
  └── depends_on: backend

backend
  └── depends_on: database (condition: service_healthy)
```

## Fluxo de Dados

1. **Requisição do Cliente:**
   - Cliente acessa http://localhost
   - Nginx recebe na porta 80

2. **Roteamento:**
   - Requisições para `/` → Frontend
   - Requisições para `/api/` → Backend

3. **Processamento:**
   - Frontend serve páginas estáticas
   - Backend processa lógica de negócio
   - Backend consulta/modifica dados no MySQL

4. **Resposta:**
   - Backend retorna JSON
   - Frontend renderiza dados
   - Nginx entrega ao cliente

## Healthchecks

Todos os serviços implementam healthchecks:

- **Frontend:** Verifica disponibilidade do servidor web
- **Backend:** Endpoint /health retorna status
- **Database:** mysqladmin ping verifica conexão

## Restart Policy

Todos os containers: `unless-stopped`
- Reiniciam automaticamente em caso de falha
- Não reiniciam se parados manualmente

## Segurança

- Portas internas não expostas ao host
- Comunicação via rede privada
- Credenciais via variáveis de ambiente
- Volumes read-only onde apropriado

## Escalabilidade

A arquitetura permite:
- Múltiplas instâncias de frontend
- Múltiplas instâncias de backend
- Load balancing via Nginx
- Separação de concerns
