import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, expect, test } from 'vitest';
import TestingTodo from './TestingTodo.jsx';

afterEach(cleanup);

test('renders the Todo app heading', () => {
  render(<TestingTodo />);
  expect(screen.getByRole('heading', { name: 'My Todolist' })).toBeInTheDocument();
});

test('adds two todos and Clear removes both rows', () => {
  render(<TestingTodo />);
  const addButton = screen.getByRole('button', { name: 'Add' });
  const table = within(screen.getByRole('table'));
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Go to coffee' } });
  fireEvent.change(screen.getByLabelText('Date'), { target: { value: '13.12.2026' } });
  fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'Open' } });
  fireEvent.click(addButton);
  expect(table.getByRole('row', { name: 'Go to coffee 13.12.2026 Open' })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Read React notes' } });
  fireEvent.click(addButton);
  expect(table.getAllByRole('row')).toHaveLength(3);

  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(table.queryByText('Go to coffee')).not.toBeInTheDocument();
  expect(table.queryByText('Read React notes')).not.toBeInTheDocument();
  expect(table.getAllByRole('row')).toHaveLength(1);
});
