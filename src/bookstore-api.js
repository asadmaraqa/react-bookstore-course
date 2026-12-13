import booksSeed from '../firebase/books.json';

export function rowsFrom(data) {
  return Object.entries(data ?? {}).map(([id, book]) => ({ ...book, id }));
}

export function localBooks(storage) {
  const key = 'react-course-bookstore';
  function load() {
    const saved = storage.getItem(key);
    return saved ? JSON.parse(saved) : booksSeed.books;
  }

  return {
    mode: 'Local practice',
    async list() { return rowsFrom(load()); },
    async add(book) {
      const id = crypto.randomUUID();
      storage.setItem(key, JSON.stringify({ ...load(), [id]: book }));
      return id;
    },
    async remove(id) {
      const books = { ...load() };
      delete books[id];
      storage.setItem(key, JSON.stringify(books));
    },
  };
}

export async function connectFirebaseBooks({ origin, user, fetcher = fetch }) {
  const collectionPath = `practice/${encodeURIComponent(user.uid)}`;

  async function request(path, method = 'GET', body) {
    const url = new URL(`${path}.json`, origin);
    url.searchParams.set('auth', await user.getIdToken());
    const response = await fetcher(url, {
      method,
      ...(body === undefined ? {} : {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
    });
    if (!response.ok) throw new Error(`The bookstore request failed (HTTP ${response.status}).`);
    return response.json();
  }

  let firstList = null;
  const practice = await request(collectionPath);
  if (!practice?.initialized) {
    const seeds = await request('books');
    await request(collectionPath, 'PATCH', { initialized: true, books: seeds ?? booksSeed.books });
    firstList = rowsFrom(seeds ?? booksSeed.books);
  }

  const booksPath = `${collectionPath}/books`;
  return {
    mode: 'Firebase practice',
    async list() {
      if (firstList) {
        const rows = firstList;
        firstList = null;
        return rows;
      }
      return rowsFrom(await request(booksPath));
    },
    async add(book) { return (await request(booksPath, 'POST', book)).name; },
    async remove(id) { await request(`${booksPath}/${encodeURIComponent(id)}`, 'DELETE'); },
  };
}
