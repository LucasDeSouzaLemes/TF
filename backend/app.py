from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import os
import time

app = Flask(__name__)
CORS(app)

def get_db():
    return mysql.connector.connect(
        host=os.getenv('DB_HOST', 'database'),
        user=os.getenv('DB_USER', 'bloguser'),
        password=os.getenv('DB_PASSWORD', 'blogpass'),
        database=os.getenv('DB_NAME', 'blogdb'),
        charset='utf8mb4',
        collation='utf8mb4_unicode_ci'
    )

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'}), 200

@app.route('/api/posts', methods=['GET'])
def get_posts():
    conn = get_db()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM posts ORDER BY created_at DESC')
    posts = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(posts), 200

@app.route('/api/posts/<int:post_id>', methods=['GET'])
def get_post(post_id):
    conn = get_db()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM posts WHERE id = %s', (post_id,))
    post = cursor.fetchone()
    cursor.close()
    conn.close()
    if post:
        return jsonify(post), 200
    return jsonify({'error': 'Post não encontrado'}), 404

@app.route('/api/posts', methods=['POST'])
def create_post():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO posts (title, content, author) VALUES (%s, %s, %s)',
        (data['title'], data['content'], data['author'])
    )
    conn.commit()
    post_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'id': post_id, 'message': 'Post criado'}), 201

@app.route('/api/posts/<int:post_id>', methods=['PUT'])
def update_post(post_id):
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        'UPDATE posts SET title = %s, content = %s, author = %s WHERE id = %s',
        (data['title'], data['content'], data['author'], post_id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Post atualizado'}), 200

@app.route('/api/posts/<int:post_id>', methods=['DELETE'])
def delete_post(post_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM posts WHERE id = %s', (post_id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Post deletado'}), 200

if __name__ == '__main__':
    time.sleep(10)
    app.run(host='0.0.0.0', port=5000)
