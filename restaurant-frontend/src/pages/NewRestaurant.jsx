import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function NewRestaurant() {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(4)
  const [location, setLocation] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // basic client-side validation
    if (!name.trim()) return setError('Name is required')
    if (!location.trim()) return setError('Location is required')
    if (isNaN(rating) || rating < 1 || rating > 5) return setError('Rating must be between 1 and 5')

    setLoading(true)
    try {
      await api.post('/api/restaurants', {
        name: name.trim(),
        rating: Number(rating),
        location: location.trim(),
      })
      // redirect to restaurant list (existing page is /restaurant)
      navigate('/restaurant')
    } catch (err) {
      console.error('Create restaurant error', err)
      // prefer server message if present
      const msg = err?.response?.data || err.message || 'Create failed'
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 600, margin: '0 auto' }}>
      <h1>Create Restaurant</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <input
          type="text"
          placeholder="Restaurant Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          onChange={e => setRating(e.target.value)}
          min="1"
          max="5"
          step="0.1"
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating…' : 'Create Restaurant'}
        </button>

        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
    </div>
  )
}
