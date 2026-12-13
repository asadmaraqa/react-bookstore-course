import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline } from '@mui/material';
import MaterialTodo from './MaterialTodo.jsx';

createRoot(document.getElementById('root')).render(<><CssBaseline /><MaterialTodo /></>);
