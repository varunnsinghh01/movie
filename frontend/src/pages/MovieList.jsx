import React, { useEffect, useState } from 'react';
import API from '../api/api';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';

export default function MovieList(){
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [q, setQ] = useState('');
  const [genre, setGenre] = useState('');

  const fetch = async () => {
    try {
      const res = await API.get('/movies', { params: { page, limit:12, search:q, genre }});
      setMovies(res.data.movies);
      setTotalPages(res.data.pages || 1);
    } catch(err){ console.error(err); }
  };

  useEffect(()=> { fetch(); }, [page, q, genre]);

  if(!movies) return <Loading />;

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search movies..." className="border p-2 rounded flex-1" />
        <select value={genre} onChange={e=>setGenre(e.target.value)} className="border p-2 rounded">
          <option value="">All genres</option>
          <option value="Action">Action</option>
          <option value="Drama">Drama</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map(m => <MovieCard key={m._id} movie={m} />)}
      </div>

      <div className="mt-4 flex justify-between">
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="btn">Prev</button>
        <div>Page {page} / {totalPages}</div>
        <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} className="btn">Next</button>
      </div>
    </div>
  );
}
