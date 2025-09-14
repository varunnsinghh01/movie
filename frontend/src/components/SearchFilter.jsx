import React from 'react'


export default function SearchFilter({ q, setQ, genre, setGenre, year, setYear }) {
    return (
        <div className="flex gap-2 mb-4">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search movies..." className="border p-2 rounded flex-1" />


            <select value={genre} onChange={e => setGenre(e.target.value)} className="border p-2 rounded">
                <option value="">All genres</option>
                <option value="Action">Action</option>
                <option value="Drama">Drama</option>
                <option value="Comedy">Comedy</option>
                <option value="Thriller">Thriller</option>
            </select>


            <input value={year || ''} onChange={e => setYear(e.target.value)} placeholder="Year" className="border p-2 rounded w-24" />
        </div>
    )
}