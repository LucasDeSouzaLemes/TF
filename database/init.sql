CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO posts (title, content, author) VALUES
('Bem-vindo ao Blog', 'Este e o primeiro post do nosso sistema de blog multi-container!', 'Admin'),
('Docker Compose', 'Orquestracao de containers facilita o desenvolvimento e deploy de aplicacoes.', 'DevOps'),
('Persistencia de Dados', 'Volumes Docker garantem que os dados sobrevivam ao restart dos containers.', 'DBA');
