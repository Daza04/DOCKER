import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las tareas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('El título es requerido');
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        await axios.put(`${API_URL}/tasks/${editingId}`, formData);
      } else {
        await axios.post(`${API_URL}/tasks`, formData);
      }
      setFormData({ title: '', description: '' });
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      setError('Error al guardar la tarea');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setFormData({ title: task.title, description: task.description || '' });
    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta tarea?')) return;

    try {
      setLoading(true);
      await axios.delete(`${API_URL}/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError('Error al eliminar la tarea');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      await axios.put(`${API_URL}/tasks/${task.id}`, {
        completed: !task.completed
      });
      fetchTasks();
    } catch (err) {
      setError('Error al actualizar la tarea');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '' });
    setEditingId(null);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <div className="brand">
            <h1>📝 Gestor de Tareas</h1>
            <span className="tagline">CRUD • React + Python • Docker</span>
          </div>
          <div className="header-actions">
            <button className="btn-ghost" title="Ajustes">⚙️</button>
          </div>
        </header>

        {error && (
          <div className="alert alert-error">
            {error}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        <div className="form-container">
          <h2>{editingId ? '✏️ Editar Tarea' : '➕ Nueva Tarea'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Título *</label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ej: Completar el taller de Docker"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Agrega más detalles sobre la tarea..."
                rows="3"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? '⏳ Guardando...' : editingId ? '💾 Actualizar' : '➕ Crear'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  ❌ Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="tasks-container">
          <h2>📋 Lista de Tareas ({tasks.length})</h2>
          {loading && tasks.length === 0 ? (
            <div className="loading">Cargando tareas...</div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <p>🎉 No hay tareas pendientes</p>
              <p>¡Crea tu primera tarea arriba!</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
                  <div className="task-header">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task)}
                      className="task-checkbox"
                    />
                    <h3>{task.title}</h3>
                  </div>
                  {task.description && (
                    <p className="task-description">{task.description}</p>
                  )}
                  <div className="task-footer">
                    <span className="task-date">
                      {new Date(task.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <div className="task-actions">
                      <button
                        onClick={() => handleEdit(task)}
                        className="btn-icon btn-edit"
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="btn-icon btn-delete"
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
