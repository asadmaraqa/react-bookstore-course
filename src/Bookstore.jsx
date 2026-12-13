import React, { useEffect, useState } from 'react';
import { Alert, AppBar, Button, IconButton, Stack, TextField, Toolbar, Tooltip, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { DataGrid } from '@mui/x-data-grid';

const emptyBook = { title: '', author: '', year: '', isbn: '', price: '' };
const fields = [
  { field: 'title', headerName: 'Title', flex: 2, minWidth: 180 },
  { field: 'author', headerName: 'Author', flex: 1, minWidth: 130 },
  { field: 'year', headerName: 'Year', width: 90 },
  { field: 'isbn', headerName: 'ISBN', width: 145 },
  { field: 'price', headerName: 'Price', width: 90, type: 'number', valueGetter: value => Number(value) },
];

export default function Bookstore({ startLibrary, usesFirebase }) {
  const [library, setLibrary] = useState(null);
  const [books, setBooks] = useState([]);
  const [draft, setDraft] = useState(emptyBook);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run(operation) {
    setBusy(true);
    setError('');
    try {
      await operation();
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'The bookstore operation failed.');
    } finally {
      setBusy(false);
    }
  }

  function start() {
    return run(async () => {
      const connection = await startLibrary();
      const rows = await connection.list();
      setLibrary(connection);
      setBooks(rows);
    });
  }

  useEffect(() => {
    if (!usesFirebase) void start();
  }, [usesFirebase]);

  function changeField({ target: { name, value } }) {
    setDraft(current => ({ ...current, [name]: value }));
  }

  function add(event) {
    event.preventDefault();
    const book = Object.fromEntries(Object.entries(draft).map(([field, value]) => [field, value.trim()]));
    if (!book.title || !book.author) {
      setError('Enter a title and author.');
      return;
    }
    void run(async () => {
      const id = await library.add(book);
      setBooks(current => [...current, { ...book, id }]);
      setDraft(emptyBook);
    });
  }

  function remove(id) {
    void run(async () => {
      await library.remove(id);
      setBooks(current => current.filter(book => book.id !== id));
    });
  }

  const columns = [...fields, {
    field: 'actions', headerName: 'Actions', width: 85, sortable: false, filterable: false,
    renderCell: ({ row }) => (
      <Tooltip title="Delete book" describeChild>
        <span>
          <IconButton aria-label={`Delete ${row.title}`} color="error" disabled={busy} onClick={() => remove(row.id)}>
            <DeleteIcon />
          </IconButton>
        </span>
      </Tooltip>
    ),
  }];

  return (
    <>
      <AppBar position="static">
        <Toolbar><Typography component="h1" variant="h6">Bookstore</Typography></Toolbar>
      </AppBar>
      <Stack component="main" spacing={2} sx={{ maxWidth: 1100, mx: 'auto', p: 2 }}>
        {error && <Alert severity="error">{error}</Alert>}
        {!library ? (
          <Button variant="contained" disabled={busy} onClick={start}>
            {usesFirebase ? 'Open my Firebase bookstore' : 'Load local bookstore'}
          </Button>
        ) : (
          <>
            <Typography variant="body2" role="status">{library.mode} · {books.length} books</Typography>
            <Stack component="form" onSubmit={add} spacing={1} direction={{ xs: 'column', md: 'row' }}>
              {fields.map(({ field, headerName }) => (
                <TextField
                  key={field}
                  name={field}
                  label={headerName}
                  required={['title', 'author'].includes(field)}
                  value={draft[field]}
                  onChange={changeField}
                  type={field === 'price' ? 'number' : 'text'}
                  slotProps={field === 'price' ? { htmlInput: { min: 0, step: 0.01 } } : undefined}
                />
              ))}
              <Button variant="contained" type="submit" disabled={busy}>Add book</Button>
            </Stack>
            <div style={{ height: 480, width: '100%' }}>
              <DataGrid aria-label="Books" rows={books} columns={columns} showToolbar disableRowSelectionOnClick />
            </div>
          </>
        )}
      </Stack>
    </>
  );
}
