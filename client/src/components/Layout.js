import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Reviews', to: '/reviews' },
];

const Layout = () => (
  <div className="min-h-screen flex flex-col bg-brand-light text-slate-900">
    <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <NavLink to="/" className="text-2xl font-serif font-semibold text-brand-dark">Leaf &amp; Lore</NavLink>
        <nav className="flex gap-4 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `uppercase tracking-widest transition-colors ${
                  isActive ? 'text-brand-dark' : 'text-slate-500 hover:text-brand-dark'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="bg-slate-900 text-slate-100 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-xl">Leaf &amp; Lore — Books for every chapter.</p>
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} Crafted with React, Router, and Tailwind.</p>
      </div>
    </footer>
  </div>
);

export default Layout;
