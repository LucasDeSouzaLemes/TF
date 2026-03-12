const API_URL = '/api';

// Listar posts na página principal
if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
    loadPosts();
}

// Carregar post individual
if (window.location.pathname === '/post.html') {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    if (postId) loadPost(postId);
}

// Formulário de novo post
const postForm = document.getElementById('post-form');
if (postForm) {
    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const content = document.getElementById('content').value;
        const author = document.getElementById('author').value;

        try {
            const response = await fetch(`${API_URL}/posts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, author })
            });
            if (response.ok) {
                alert('Post criado com sucesso!');
                window.location.href = '/';
            }
        } catch (error) {
            alert('Erro ao criar post');
        }
    });
}

async function loadPosts() {
    try {
        const response = await fetch(`${API_URL}/posts`);
        const posts = await response.json();
        const container = document.getElementById('posts-container');
        
        if (posts.length === 0) {
            container.innerHTML = '<p>Nenhum post encontrado.</p>';
            return;
        }

        container.innerHTML = posts.map(post => `
            <div class="post-card">
                <h2>${post.title}</h2>
                <div class="meta">Por ${post.author} em ${new Date(post.created_at).toLocaleDateString('pt-BR')}</div>
                <p>${post.content.substring(0, 150)}...</p>
                <div class="actions">
                    <button class="btn-view" onclick="viewPost(${post.id})">Ver Post</button>
                    <button class="btn-delete" onclick="deletePost(${post.id})">Deletar</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar posts:', error);
    }
}

async function loadPost(id) {
    try {
        const response = await fetch(`${API_URL}/posts/${id}`);
        const post = await response.json();
        const container = document.getElementById('post-detail');
        
        container.innerHTML = `
            <h2>${post.title}</h2>
            <div class="meta">Por ${post.author} em ${new Date(post.created_at).toLocaleDateString('pt-BR')}</div>
            <div class="content">${post.content}</div>
            <button class="btn-view" onclick="window.location.href='/'">Voltar</button>
        `;
    } catch (error) {
        console.error('Erro ao carregar post:', error);
    }
}

function viewPost(id) {
    window.location.href = `/post.html?id=${id}`;
}

async function deletePost(id) {
    if (!confirm('Deseja realmente deletar este post?')) return;
    
    try {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            alert('Post deletado com sucesso!');
            loadPosts();
        }
    } catch (error) {
        alert('Erro ao deletar post');
    }
}
