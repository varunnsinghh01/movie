import React, { useState, useContext } from 'react'
import API from '../api/api'
import { AuthContext } from '../contexts/AuthContext'


export default function ReviewForm({ movieId, onPosted }) {
    const [rating, setRating] = useState(5)
    const [text, setText] = useState('')
    const [loading, setLoading] = useState(false)
    const { user } = useContext(AuthContext)


    const submit = async (e) => {
        e.preventDefault()
        if (!user) return
        setLoading(true)
        try {
            await API.post(`/movies/${movieId}/reviews`, { rating, text })
            setText('')
            onPosted()
        } catch (err) {
            console.error(err)
            alert(err?.response?.data?.msg || 'Could not post review')
        }
        setLoading(false)
    }


    if (!user) return null


    return (
        <form onSubmit={submit} className="mt-2 p-3 border rounded bg-white">
            <div className="flex items-center gap-3">
                <label className="font-medium">Rating</label>
                <select value={rating} onChange={e => setRating(Number(e.target.value))} className="border p-1 rounded">
                    {[5, 4, 3, 2, 1].map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <button disabled={loading} type="submit" className="ml-auto bg-blue-600 text-white px-3 py-1 rounded">Post</button>
            </div>
            <textarea value={text} onChange={e => setText(e.target.value)} className="w-full mt-2 p-2 border rounded" placeholder="Write your review..." />
        </form>
    )
}