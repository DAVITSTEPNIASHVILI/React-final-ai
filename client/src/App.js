import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ReviewsPage from './pages/ReviewsPage';
import { BookProvider } from './context/BookContext';

function App() {
  return (
    <BrowserRouter>
      <BookProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
          </Route>
        </Routes>
      </BookProvider>
    </BrowserRouter>
  );
}

export default App;
