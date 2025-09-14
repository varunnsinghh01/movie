import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/api'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'

export default function Home(){
  const [featured, setFeatured] = useState([])
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        // fetch top-rated (featured) and recent/trending movies in parallel
        const [topRes, recentRes] = await Promise.all([
          API.get('/movies', { params: { page:1, limit:6, minRating:4 } }),
          API.get('/movies', { params: { page:1, limit:8 } })
        ])

        if(!mounted) return
        setFeatured(topRes.data?.movies || [])
        setTrending(recentRes.data?.movies || [])
      } catch(err){
        console.error('Home fetch error', err)
        if(!mounted) return
        setError(err?.response?.data?.msg || 'Failed to load movies')
      } finally {
        if(mounted) setLoading(false)
      }
    }

    fetchData()
    return () => { mounted = false }
  }, [])

  if(loading) return <Loading />
  if(error) return <div className="text-red-500">{error}</div>

  return (
    <div>
      <section className="mb-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Welcome to MovieZone</h1>
            <p className="mt-2">Browse, review and rate your favourite movies. Discover trending films and top rated picks.</p>
            <div className="mt-4 flex gap-2">
              <Link to="/movies" className="bg-white text-blue-600 px-4 py-2 rounded font-medium">Browse all movies</Link>
              <a href="#featured" className="border border-white px-4 py-2 rounded text-white">See featured</a>
            </div>
          </div>

          <div className="w-full md:w-1/3">
            <img src="/placeholder.jpg" alt="movies" className="rounded shadow-md w-full object-cover h-44" />
          </div>
        </div>
      </section>

      <section id="featured" className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Featured (Top Rated)</h2>
          <Link to="/movies?minRating=4" className="text-sm text-blue-600">View all</Link>
        </div>

        {featured.length === 0 ? (
          <div className="text-sm text-gray-600">No featured movies yet.</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featured.map(m => <MovieCard key={m._id} movie={m} />)}
          </div>
        )}
      </section>

      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Trending</h2>
          <Link to="/movies" className="text-sm text-blue-600">See all</Link>
        </div>

        {trending.length === 0 ? (
          <div>No trending movies</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trending.map(m => <MovieCard key={m._id} movie={m} />)}
          </div>
        )}
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Explore</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow-sm">
            <h3 className="font-semibold">Search & Filters</h3>
            <p className="text-sm text-gray-600 mt-1">Use the movies page to search by title, genre, year and rating.</p>
            <Link to="/movies" className="mt-3 inline-block text-blue-600">Go to Movies</Link>
          </div>

          <div className="p-4 bg-white rounded shadow-sm">
            <h3 className="font-semibold">Add Reviews</h3>
            <p className="text-sm text-gray-600 mt-1">Rate and review movies on each movie's detail page.</p>
          </div>

          <div className="p-4 bg-white rounded shadow-sm">
            <h3 className="font-semibold">Watchlist</h3>
            <p className="text-sm text-gray-600 mt-1">Add favourites to your watchlist to find them quickly later.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
