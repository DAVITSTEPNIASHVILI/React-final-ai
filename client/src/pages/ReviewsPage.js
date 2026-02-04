const testimonials = [
  {
    name: 'Priya S.',
    role: 'Community Librarian',
    feedback:
      'Leaf & Lore feels like a salon for readers. Their annotated picks help me build programs for teens and elders alike.',
  },
  {
    name: 'Marco T.',
    role: 'Product Designer',
    feedback:
      'The online catalog is gorgeous on mobile and desktop. I love the rotating bundles—they keep my nightstand fresh.',
  },
  {
    name: 'Yuki A.',
    role: 'Poet & Facilitator',
    feedback:
      'Their reviews page doubles as a book club board. I have discovered so many voices through the community spotlights.',
  },
];

const ReviewsPage = () => (
  <div className="max-w-5xl mx-auto px-4 py-16 space-y-12">
    <header className="text-center space-y-4">
      <p className="uppercase tracking-[0.35em] text-sm text-slate-500">Readers first</p>
      <h1 className="text-4xl font-serif text-slate-900">Why our community keeps returning</h1>
      <p className="text-slate-600">
        Reviews from our members, annotated events, and digital subscribers—because the best marketing is a
        friend who won’t stop talking about their latest read.
      </p>
    </header>

    <section className="grid gap-8 md:grid-cols-3">
      {testimonials.map((item) => (
        <article key={item.name} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
          <p className="text-slate-600 text-sm mb-4">{item.feedback}</p>
          <h3 className="font-semibold text-slate-900">{item.name}</h3>
          <p className="text-xs uppercase tracking-widest text-slate-400">{item.role}</p>
        </article>
      ))}
    </section>

    <section className="bg-slate-900 text-white rounded-3xl p-10 space-y-4">
      <h2 className="text-3xl font-serif">Review circles &amp; annotated clubs</h2>
      <p className="text-slate-200">
        Join a bi-weekly guided review circle where we pair a book with music, a recipe, and prompts.
        Members publish their findings in our digital magazine.
      </p>
      <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-medium">Get the calendar</button>
    </section>
  </div>
);

export default ReviewsPage;
