import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodoStatus, updateTodo, deleteTodo } from '../features/todoSlice';
import './TodoItem.css';

const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const dispatch = useDispatch();

  const handleToggleStatus = () => {
    dispatch(toggleTodoStatus(todo.id));
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      dispatch(updateTodo({
        id: todo.id,
        title: editTitle.trim(),
        content: editTitle.trim()
      }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    dispatch(deleteTodo(todo.id));
    setShowDeleteConfirm(false);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <>
      <div className={`todo-item ${todo.status === 'completed' ? 'completed' : ''}`}>
        <div className="todo-content">
          <input
            type="checkbox"
            checked={todo.status === 'completed'}
            onChange={handleToggleStatus}
            className="todo-checkbox"
          />
          
          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="edit-input"
                onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                autoFocus
              />
              <div className="edit-actions">
                <button onClick={handleSave} className="save-button">Save</button>
                <button onClick={handleCancel} className="cancel-button">Cancel</button>
              </div>
            </div>
          ) : (
            <span 
              className="todo-text"
              onDoubleClick={handleEdit}
            >
              {todo.title}
            </span>
          )}
          
          <button onClick={handleDelete} className="delete-button">
            ×
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm-modal">
            <h3>Xác nhận xóa</h3>
            <p>Bạn có chắc chắn muốn xóa công việc "{todo.title}"?</p>
            <div className="confirm-actions">
              <button onClick={confirmDelete} className="confirm-delete-button">
                Xóa
              </button>
              <button onClick={cancelDelete} className="cancel-delete-button">
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TodoItem;
