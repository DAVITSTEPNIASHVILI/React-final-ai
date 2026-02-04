import { NavLink } from 'react-router-dom';
import { useBookContext } from '../context/BookContext';

const HomePage = () => {
  const { featured, favorites, toggleFavorite } = useBookContext();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <p className="uppercase tracking-[0.35em] text-sm text-slate-600">Curated catalog</p>
          <h1 className="text-4xl sm:text-5xl font-serif text-slate-900 leading-tight">
            Discover books that feel like cozy conversations.
          </h1>
          <p className="text-lg text-slate-600">
            Leaf &amp; Lore is a modern bookstore concept with in-store lounges, annotated collections, and
            a passionate community of readers. Shop online, pick up in-store, or subscribe for curated bundles.
          </p>
          <div className="flex flex-wrap gap-4">
            <NavLink to="/products" className="px-6 py-3 bg-brand-dark text-white rounded-full shadow-lg">
              Browse Catalog
            </NavLink>
            <NavLink
              to="/reviews"
              className="px-6 py-3 border border-brand-dark text-brand-dark rounded-full hover:bg-white"
            >
              Community Voices
            </NavLink>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {featured.map((book) => (
            <article
              key={book.id}
              className="bg-white rounded-3xl shadow-lg p-6 space-y-3 border border-slate-100"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img src={book.cover} alt={book.title} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">#{book.genre}</p>
                <h3 className="font-serif text-xl text-slate-900">{book.title}</h3>
                <p className="text-sm text-slate-500">{book.author}</p>
              </div>
              <button
                onClick={() => toggleFavorite(book.id)}
                className={`text-sm font-medium ${
                  favorites.includes(book.id) ? 'text-brand-dark' : 'text-slate-400'
                }`}
              >
                {favorites.includes(book.id) ? '★ Favorite' : '☆ Save to favorites'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Annotated Shelves',
            body: 'Handwritten notes from our curators help you pick books by mood, not just genre.',
          },
          {
            title: 'Slow Bar & Espresso',
            body: 'Sip seasonal drinks while exploring. Each beverage is paired with a reading playlist.',
          },
          {
            title: 'Member Bundles',
            body: 'Monthly themed boxes with 2 books, art prints, and conversation guides.',
          },
        ].map((feature) => (
          <article key={feature.title} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-serif text-2xl mb-3 text-slate-900">{feature.title}</h3>
            <p className="text-slate-600">{feature.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default HomePage;