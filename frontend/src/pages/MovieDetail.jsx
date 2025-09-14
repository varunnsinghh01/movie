import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';
import ReviewForm from '../components/ReviewForm';
import { AuthContext } from '../contexts/AuthContext';

export default function MovieDetail(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const { user } = useContext(AuthContext);

  const fetch = async () => {
    try {
      const res = await API.get(`/movies/${id}`);
      setMovie(res.data.movie);
      setReviews(res.data.reviews);
    } catch(err){ console.error(err); }
  };

  useEffect(()=> { fetch(); }, [id]);

  if(!movie) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div><img src={movie.posterUrl} alt={movie.title} className="w-full rounded" /></div>
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold">{movie.title} <span className="text-sm">({movie.releaseYear})</span></h1>
          <div>Director: {movie.director}</div>
          <div>Cast: {movie.cast?.join(', ')}</div>
          <p className="mt-2">{movie.synopsis}</p>
          <div className="mt-2">⭐ {movie.averageRating} • {movie.reviewCount} reviews</div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">Reviews</h2>
        {user ? <ReviewForm movieId={id} onPosted={fetch} /> : <div className="text-sm">Login to post a review.</div>}

        <div className="mt-4 space-y-4">
          {reviews.length === 0 ? <div>No reviews yet.</div> : reviews.map(r=>(
            <div key={r._id} className="p-3 border rounded">
              <div className="font-semibold">{r.user.username} • {new Date(r.createdAt).toLocaleString()}</div>
              <div>Rating: {r.rating} / 5</div>
              <div className="mt-1">{r.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
