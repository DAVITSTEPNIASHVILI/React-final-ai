import { createContext, useContext, useMemo, useReducer } from 'react';
import { FEATURED_BOOKS } from '../data/books';

const BookContext = createContext();

const initialState = {
  featured: FEATURED_BOOKS,
  favorites: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.includes(action.payload);
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((id) => id !== action.payload)
          : [...state.favorites, action.payload],
      };
    }
    default:
      return state;
  }
}

export const BookProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(
    () => ({
      featured: state.featured,
      favorites: state.favorites,
      toggleFavorite: (id) => dispatch({ type: 'TOGGLE_FAVORITE', payload: id }),
    }),
    [state.featured, state.favorites]
  );

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

export const useBookContext = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBookContext must be used within BookProvider');
  }
  return context;
};
