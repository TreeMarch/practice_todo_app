import type { Todo } from '@/types/todo';
import TodoItem from './components/TodoItem';
import React, { useState } from 'react';

export default function App(){
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Học React', completed: false },
    { id: 2, text: 'Học TypeScript', completed: false }
  ]);
  const [inputValue, setInputValue] = useState<string>('');

  const handleAddTodo = (): void => {
    if (inputValue.trim() === '') return;
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const handleToggleTodo = (id: number): void => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id: number): void => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') handleAddTodo();
  };
  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>📝 Quản Lý Công Việc</h1>

      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Nhập công việc mới..."
          style={{ flex: 1, padding: '10px', fontSize: '16px', border: '2px solid #ddd', borderRadius: '4px' }}
        />
        <button
          onClick={handleAddTodo}
          style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Thêm
        </button>
      </div>

      <div style={{ backgroundColor: '#f9f9f9', borderRadius: '8px', overflow: 'hidden' }}>
        {todos.length === 0 ? (
          <p style={{ padding: '20px', textAlign: 'center', color: '#888' }}>Chưa có công việc nào</p>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        )}
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
        <p>
          Tổng: {todos.length} | 
          Hoàn thành: {todos.filter(t => t.completed).length} | 
          Chưa hoàn thành: {todos.filter(t => !t.completed).length}
        </p>
      </div>
    </div>
  );
}
