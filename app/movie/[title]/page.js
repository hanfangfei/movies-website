import { getMovieByTitle } from '@/lib/data'
import { notFound } from 'next/navigation'

export default async function MoviePage({ params }) {
  const { title } = await params
  const movie = await getMovieByTitle(decodeURIComponent(title))

  if (!movie) notFound()

  return (
    <div className="detail-page">
      <div className="container">
        <a href="/" className="back-link">← 返回列表</a>
        <div className="detail-header">
          <h1>{movie.title}</h1>
          <div className="subtitle">
            <span>{movie.year}</span>
            <span>·</span>
            <span>{movie.director.name}（{movie.director.region}）</span>
            <span>·</span>
            <span>{movie.duration} 分钟</span>
            <span>·</span>
            <span>评分 {movie.rating}</span>
          </div>
        </div>
        <div className="detail-body">
          <div className="section">
            <div className="label">类型</div>
            <div>
              {movie.genre.map(g => (
                <span key={g} className="genre-tag">{g}</span>
              ))}
            </div>
          </div>
          <div className="section">
            <div className="label">制片地区</div>
            <p>{movie.region.join(' / ')}</p>
          </div>
          <div className="section">
            <div className="label">剧情简介</div>
            <p className="summary">{movie.summary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
