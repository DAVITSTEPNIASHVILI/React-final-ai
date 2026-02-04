import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'https://openlibrary.org/search.json?q=bookstore&limit=12';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchBooks = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(API_URL);
        if (!active) return;
        const mapped = data.docs.map((item, index) => ({
          id: `${item.key}-${index}`,
          title: item.title,
          author: item.author_name?.[0] ?? 'Unknown Author',
          price: Math.round(((item.first_publish_year ?? 1950) % 25 + 10) * 100) / 100,
          cover: item.cover_i
            ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`
            : 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=60',
          rating: ((item.edition_count ?? 1) % 5) + 1,
          genre: item.subject?.[0] ?? 'General',
          description:
            item.first_sentence?.[0] ?? 'A curated pick from Open Library for passionate readers.',
        }));
        setBooks(mapped);
        setError(null);
      } catch (err) {
        setError('We could not load books right now. Please try again later.');
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchBooks();

    return () => {
      active = false;
    };
  }, []);

  return { books, loading, error };
};
