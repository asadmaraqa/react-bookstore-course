import React, { useState } from 'react';

const emptyTodo = { description: '', date: '', status: '' };

export default function TestingTodo() {
  const [draft, setDraft] = useState(emptyTodo);
  const [todos, setTodos] = useState([]);

  function changeField({ target: { name, value } }) {
    setDraft(current => ({ ...current, [name]: value }));
  }

  function addTodo(event) {
    event.preventDefault();
    const description = draft.description.trim();
    if (!description) return;
    const todo = { ...draft, description, id: crypto.randomUUID() };
    setTodos(current => [...current, todo]);
    setDraft(emptyTodo);
  }

  return (
    <main>
      <h1>My Todolist</h1>
      <form onSubmit={addTodo}>
        <label>Description <input name="description" placeholder="Description" value={draft.description} onChange={changeField} required /></label>
        <label>Date <input name="date" placeholder="Date" value={draft.date} onChange={changeField} /></label>
        <label>Status <input name="status" placeholder="Status" value={draft.status} onChange={changeField} /></label>
        <button type="submit">Add</button>
        <button type="button" onClick={() => setTodos([])}>Clear</button>
      </form>
      <table>
        <thead><tr><th>Description</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          {todos.map(({ id, description, date, status }) => (
            <tr key={id}><td>{description}</td><td>{date}</td><td>{status}</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
