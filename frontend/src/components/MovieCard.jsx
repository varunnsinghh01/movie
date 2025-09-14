import React from 'react'
import { Link } from 'react-router-dom'


export default function MovieCard({ movie, onRemove }) {
    return (
        <div className="card p-3 border rounded bg-white shadow-sm">
            <Link to={`/movies/${movie._id}`}>
                <img src={movie.posterUrl || '/placeholder.jpg'} alt={movie.title} className="w-full h-48 object-cover rounded" />
                <h3 className="mt-2 font-semibold">{movie.title}</h3>
            </Link>
            <div className="text-sm text-gray-600">{movie.releaseYear} • {movie.genres?.slice(0, 2).join(', ')}</div>
            <div className="mt-1">⭐ {movie.averageRating ?? '—'}</div>
            {onRemove ? (
                <button onClick={() => onRemove(movie._id)} className="mt-2 bg-red-500 text-white px-3 py-1 rounded">Remove</button>
            ) : null}
        </div>
    )
}