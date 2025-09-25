import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [],
  filter: 'all', // all, active, completed
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        title: action.payload.title,
        content: action.payload.content,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.todos.push(newTodo);
    },
    updateTodo: (state, action) => {
      const { id, title, content } = action.payload;
      const todo = state.todos.find(todo => todo.id === id);
      if (todo) {
        todo.title = title;
        todo.content = content;
        todo.updatedAt = new Date().toISOString();
      }
    },
    toggleTodoStatus: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.status = todo.status === 'active' ? 'completed' : 'active';
        todo.updatedAt = new Date().toISOString();
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, updateTodo, toggleTodoStatus, deleteTodo, setFilter } = todoSlice.actions;

export default todoSlice.reducer;
