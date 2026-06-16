import { searchMovies } from '@/lib/data'

export default async function HomePage({ searchParams }) {
  const params = await searchParams
  const keyword = params?.q || ''
  const movies = await searchMovies(keyword)

  return (
    <>
      <header className="header">
        <div className="container">
          <h1>经典电影</h1>
          <p>光影流转，经典永存</p>
          <form className="search-form" action="/">
            <input
              name="q"
              type="text"
              placeholder="搜索片名、导演或类型..."
              defaultValue={keyword}
              autoFocus
            />
            <button type="submit">搜索</button>
          </form>
        </div>
      </header>
      <main className="container">
        {keyword && (
          <p style={{ marginBottom: 16, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            搜索结果：共 {movies.length} 部电影匹配 &quot;{keyword}&quot;
          </p>
        )}
        {movies.length === 0 ? (
          <div className="empty-state">
            <p>没有找到匹配的电影</p>
          </div>
        ) : (
          <div className="movie-grid">
            {movies.map((m, i) => (
              <a key={m.title} href={`/movie/${encodeURIComponent(m.title)}`} className="movie-card">
                <div className="rank">{i + 1}</div>
                <div className="info">
                  <div className="title">{m.title}</div>
                  <div className="meta">
                    <span>{m.year}</span>
                    <span>{m.director.name}</span>
                    <span>{m.genre.join(' / ')}</span>
                  </div>
                </div>
                <div className="rating">{m.rating}</div>
              </a>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
