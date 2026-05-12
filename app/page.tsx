export default function AnimeStreamingPlatformUI() {
  const featured = [
    {
      title: 'Shadow Requiem',
      genre: 'Action • Dark Fantasy',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop'
    },
    {
      title: 'Neo Tokyo Zero',
      genre: 'Cyberpunk • Sci‑Fi',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop'
    },
    {
      title: 'Eternal Blades',
      genre: 'Adventure • Shonen',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop'
    }
  ]

  const trending = new Array(8).fill(0).map((_, i) => ({
    title: `Anime ${i + 1}`,
    image: `https://picsum.photos/400/600?random=${i + 10}`
  }))

  const continueWatching = new Array(4).fill(0).map((_, i) => ({
    title: `Episode ${i + 5}`,
    progress: `${20 + i * 15}%`,
    image: `https://picsum.photos/600/400?random=${i + 40}`
  }))

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-10">
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
              AniVerse
            </h1>

            <nav className="hidden md:flex gap-6 text-sm text-zinc-300">
              <a className="hover:text-white transition">Accueil</a>
              <a className="hover:text-white transition">Catalogue</a>
              <a className="hover:text-white transition">Simulcast</a>
              <a className="hover:text-white transition">Films</a>
              <a className="hover:text-white transition">Ma liste</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <input
              placeholder="Rechercher un anime..."
              className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center font-bold">
              I
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <img
          src={featured[0].image}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">
          <span className="bg-pink-600 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest">
            Nouvel épisode
          </span>

          <h2 className="text-6xl md:text-8xl font-black mt-6 leading-none max-w-3xl">
            Shadow Requiem
          </h2>

          <p className="mt-6 text-zinc-300 max-w-2xl text-lg leading-relaxed">
            Dans un monde ravagé par des créatures interdites, un ancien guerrier revient pour affronter les ténèbres et découvrir la vérité sur son passé.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-2xl">
              ▶ Regarder
            </button>

            <button className="bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition">
              + Ma liste
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-20 -mt-24 px-6 max-w-7xl mx-auto pb-20 space-y-16">
        {/* Continue Watching */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold">Continuer à regarder</h3>
            <button className="text-pink-400 hover:text-pink-300 text-sm">
              Voir tout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {continueWatching.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-900/80 border border-white/5 rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform"
              >
                <div className="relative h-52">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                </div>

                <div className="p-5">
                  <h4 className="font-bold text-lg">{item.title}</h4>

                  <div className="mt-4 bg-zinc-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-full"
                      style={{ width: item.progress }}
                    />
                  </div>

                  <p className="text-zinc-400 text-sm mt-2">
                    Progression : {item.progress}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold">Tendances</h3>
            <button className="text-pink-400 hover:text-pink-300 text-sm">
              Explorer
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {trending.map((anime, index) => (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  src={anime.image}
                  className="w-full h-[320px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />

                <div className="absolute bottom-0 p-4">
                  <h4 className="font-bold text-lg group-hover:text-pink-400 transition-colors">
                    {anime.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section>
          <h3 className="text-3xl font-bold mb-6">Catégories</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Shonen',
              'Seinen',
              'Fantasy',
              'Romance',
              'Horreur',
              'Sci‑Fi'
            ].map((category) => (
              <button
                key={category}
                className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-white/5 rounded-2xl py-8 font-semibold hover:border-pink-500 hover:shadow-pink-500/20 hover:shadow-xl transition-all"
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Simulcast Banner */}
        <section className="relative rounded-[40px] overflow-hidden border border-white/10 bg-gradient-to-r from-purple-900/40 to-pink-900/40">
          <div className="absolute inset-0 backdrop-blur-2xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center p-10 lg:p-16">
            <div>
              <span className="bg-pink-600 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold">
                Simulcast Premium
              </span>

              <h3 className="text-5xl font-black mt-6 leading-tight">
                Regarde les nouveaux épisodes dès leur sortie au Japon.
              </h3>

              <p className="text-zinc-300 mt-6 text-lg leading-relaxed">
                Accès anticipé, qualité 4K, mode hors-ligne et expérience sans publicité.
              </p>

              <button className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-2xl shadow-pink-500/20">
                Essayer Premium
              </button>
            </div>

            <div className="relative h-[350px] rounded-3xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 text-zinc-400 text-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            © 2026 AniVerse — Tous droits réservés.
          </div>

          <div className="flex gap-6">
            <a className="hover:text-white transition">Conditions</a>
            <a className="hover:text-white transition">Confidentialité</a>
            <a className="hover:text-white transition">Support</a>
          </div>
        </footer>
      </main>
    </div>
  )
}
