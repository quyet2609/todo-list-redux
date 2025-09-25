import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = () => {
  const { todos } = useSelector(state => state.todos);

  const activeCount = todos.filter(todo => todo.status === 'active').length;

  return (
    <div className="todo-list-container">
      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>Chưa có công việc nào. Hãy thêm công việc mới!</p>
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>
      
      {todos.length > 0 && (
        <div className="todo-summary">
          <p>Your remaining todos: <strong>{activeCount}</strong></p>
        </div>
      )}
      
      <div className="quote">
        <p>"Doing what you love is the cornerstone of having abundance in your life." - Wayne Dyer</p>
      </div>
    </div>
  );
};

export default TodoList;
