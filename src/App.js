import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <div className="App">
          <div className="app-container">
            <header className="app-header">
              <h1>Your To Do</h1>
            </header>
            
            <main className="app-main">
              <AddTodo />
              <TodoList />
            </main>
          </div>
        </div>
      </PersistGate>
    </Provider>
  );
}

export default App;
