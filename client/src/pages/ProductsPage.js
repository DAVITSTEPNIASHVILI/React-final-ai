import { useBooks } from '../hooks/useBooks';

const ProductsPage = () => {
  const { books, loading, error } = useBooks();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <header className="space-y-4 text-center mb-12">
        <p className="uppercase text-sm tracking-[0.3em] text-slate-500">Open Library Picks</p>
        <h1 className="text-4xl font-serif text-slate-900">Shop the rotating catalog</h1>
        <p className="text-slate-600">
          Pulled from the Open Library dataset with playful pricing so you can explore new authors weekly.
        </p>
      </header>

      {loading && <p className="text-center text-slate-500">Loading new arrivals...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book.id} className="bg-white rounded-3xl border border-slate-100 p-5 flex flex-col shadow-sm">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="font-serif text-xl text-slate-900">{book.title}</h3>
                <p className="text-sm text-slate-500">{book.author}</p>
                <p className="text-xs uppercase tracking-widest text-slate-400">{book.genre}</p>
                <p className="text-slate-600 text-sm">{book.description}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="text-lg font-semibold text-brand-dark">${book.price.toFixed(2)}</p>
                <p className="text-yellow-500 text-sm">{'★'.repeat(Math.round(book.rating))}</p>
              </div>
              <button className="mt-4 w-full bg-brand-dark text-white py-2 rounded-full hover:bg-brand text-base">
                Add to cart
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
