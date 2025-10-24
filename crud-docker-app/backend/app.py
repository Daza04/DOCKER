from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
import os
from psycopg2.extras import RealDictCursor

app = Flask(__name__)
CORS(app)

# Configuración de la base de datos
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'db'),
    'database': os.getenv('DB_NAME', 'crud_db'),
    'user': os.getenv('DB_USER', 'postgres'),
    'password': os.getenv('DB_PASSWORD', 'postgres123'),
    'port': os.getenv('DB_PORT', '5432')
}

def get_db_connection():
    """Obtener conexión a la base de datos"""
    conn = psycopg2.connect(**DB_CONFIG)
    return conn

def init_db():
    """Inicializar la base de datos con la tabla de tareas"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('''
        CREATE TABLE IF NOT EXISTS tasks (
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            completed BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    cur.close()
    conn.close()

@app.route('/health', methods=['GET'])
def health():
    """Endpoint de salud"""
    return jsonify({'status': 'ok', 'message': 'API funcionando correctamente'}), 200

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    """Obtener todas las tareas"""
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute('SELECT * FROM tasks ORDER BY created_at DESC')
        tasks = cur.fetchall()
        cur.close()
        conn.close()
        return jsonify(tasks), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/tasks/<int:task_id>', methods=['GET'])
def get_task(task_id):
    """Obtener una tarea específica"""
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute('SELECT * FROM tasks WHERE id = %s', (task_id,))
        task = cur.fetchone()
        cur.close()
        conn.close()
        
        if task is None:
            return jsonify({'error': 'Tarea no encontrada'}), 404
        
        return jsonify(task), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/tasks', methods=['POST'])
def create_task():
    """Crear una nueva tarea"""
    try:
        data = request.get_json()
        title = data.get('title')
        description = data.get('description', '')
        
        if not title:
            return jsonify({'error': 'El título es requerido'}), 400
        
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute(
            'INSERT INTO tasks (title, description) VALUES (%s, %s) RETURNING *',
            (title, description)
        )
        new_task = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        
        return jsonify(new_task), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    """Actualizar una tarea"""
    try:
        data = request.get_json()
        title = data.get('title')
        description = data.get('description')
        completed = data.get('completed')
        
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        
        # Construir query dinámicamente
        updates = []
        params = []
        
        if title is not None:
            updates.append('title = %s')
            params.append(title)
        if description is not None:
            updates.append('description = %s')
            params.append(description)
        if completed is not None:
            updates.append('completed = %s')
            params.append(completed)
        
        if not updates:
            return jsonify({'error': 'No hay datos para actualizar'}), 400
        
        params.append(task_id)
        query = f"UPDATE tasks SET {', '.join(updates)} WHERE id = %s RETURNING *"
        
        cur.execute(query, params)
        updated_task = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        
        if updated_task is None:
            return jsonify({'error': 'Tarea no encontrada'}), 404
        
        return jsonify(updated_task), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    """Eliminar una tarea"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('DELETE FROM tasks WHERE id = %s RETURNING id', (task_id,))
        deleted = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        
        if deleted is None:
            return jsonify({'error': 'Tarea no encontrada'}), 404
        
        return jsonify({'message': 'Tarea eliminada exitosamente'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Inicializar la base de datos
    import time
    max_retries = 5
    for i in range(max_retries):
        try:
            init_db()
            print("Base de datos inicializada correctamente")
            break
        except Exception as e:
            if i < max_retries - 1:
                print(f"Intento {i+1} fallido, reintentando en 5 segundos...")
                time.sleep(5)
            else:
                print(f"Error al inicializar la base de datos: {e}")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
