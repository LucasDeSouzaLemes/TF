# Documentação da API

## Base URL
```
http://localhost/api
```

## Endpoints

### Health Check
**GET** `/health`

Verifica o status da API.

**Response:**
```json
{
  "status": "healthy"
}
```

---

### Listar Posts
**GET** `/api/posts`

Retorna todos os posts ordenados por data de criação (mais recentes primeiro).

**Response:**
```json
[
  {
    "id": 1,
    "title": "Título do Post",
    "content": "Conteúdo completo do post...",
    "author": "Nome do Autor",
    "created_at": "2024-01-15T10:30:00"
  }
]
```

---

### Obter Post Específico
**GET** `/api/posts/:id`

Retorna um post específico pelo ID.

**Parameters:**
- `id` (path) - ID do post

**Response:**
```json
{
  "id": 1,
  "title": "Título do Post",
  "content": "Conteúdo completo do post...",
  "author": "Nome do Autor",
  "created_at": "2024-01-15T10:30:00"
}
```

**Error Response:**
```json
{
  "error": "Post não encontrado"
}
```

---

### Criar Post
**POST** `/api/posts`

Cria um novo post.

**Request Body:**
```json
{
  "title": "Título do Post",
  "content": "Conteúdo do post...",
  "author": "Nome do Autor"
}
```

**Response:**
```json
{
  "id": 4,
  "message": "Post criado"
}
```

---

### Atualizar Post
**PUT** `/api/posts/:id`

Atualiza um post existente.

**Parameters:**
- `id` (path) - ID do post

**Request Body:**
```json
{
  "title": "Título Atualizado",
  "content": "Conteúdo atualizado...",
  "author": "Nome do Autor"
}
```

**Response:**
```json
{
  "message": "Post atualizado"
}
```

---

### Deletar Post
**DELETE** `/api/posts/:id`

Remove um post.

**Parameters:**
- `id` (path) - ID do post

**Response:**
```json
{
  "message": "Post deletado"
}
```

---

## Códigos de Status HTTP

- `200 OK` - Requisição bem-sucedida
- `201 Created` - Recurso criado com sucesso
- `404 Not Found` - Recurso não encontrado
- `500 Internal Server Error` - Erro no servidor

## Exemplos de Uso

### cURL

```bash
# Listar posts
curl http://localhost/api/posts

# Criar post
curl -X POST http://localhost/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Novo Post","content":"Conteúdo...","author":"João"}'

# Obter post específico
curl http://localhost/api/posts/1

# Atualizar post
curl -X PUT http://localhost/api/posts/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Título Atualizado","content":"Novo conteúdo...","author":"João"}'

# Deletar post
curl -X DELETE http://localhost/api/posts/1
```
