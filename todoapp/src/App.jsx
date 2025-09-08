// App.jsx
import React from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import Stats from './components/Stats';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Todo App</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </header>
        
        <main>
          <AddTodoForm />
          <Stats />
          <TodoList />
        </main>
        
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Double-click a task to edit it • Click the checkbox to mark as complete</p>
        </footer>
      </div>
    </div>
  );
};

export default App;