import React, { useState } from 'react';
import { AppBar, Button, IconButton, Stack, TextField, Toolbar, Tooltip, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import { DataGrid } from '@mui/x-data-grid';

const emptyTodo = { description: '', date: '' };

export default function MaterialTodo() {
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

  function removeTodo(id) {
    setTodos(current => current.filter(todo => todo.id !== id));
  }

  const columns = [
    { field: 'description', headerName: 'Description', flex: 2, minWidth: 150 },
    { field: 'date', headerName: 'Date', flex: 1, minWidth: 120 },
    {
      field: 'delete', headerName: 'Actions', width: 100, sortable: false, filterable: false,
      renderCell: ({ row }) => (
        <Tooltip title="Delete todo" describeChild>
          <IconButton
            aria-label={`Delete ${row.description}`}
            color="error"
            onClick={() => removeTodo(row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <>
      <AppBar position="static">
        <Toolbar><Typography component="h1" variant="h6">Todolist</Typography></Toolbar>
      </AppBar>
      <Stack component="main" spacing={2} sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
        <Stack component="form" onSubmit={addTodo} spacing={2} direction={{ xs: 'column', sm: 'row' }}>
          <TextField name="description" label="Description" value={draft.description} onChange={changeField} required />
          <TextField name="date" label="Date" value={draft.date} onChange={changeField} />
          <Button type="submit" variant="outlined" startIcon={<SaveIcon />}>Add</Button>
        </Stack>
        <div style={{ height: 420, width: '100%' }}>
          <DataGrid aria-label="Todos" rows={todos} columns={columns} disableRowSelectionOnClick />
        </div>
      </Stack>
    </>
  );
}
