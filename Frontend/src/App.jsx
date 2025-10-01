import React, { useState } from 'react'

function PostOfficeCard({ po }) {
  return (
    <div className="card">
      <h3>{po.Name}</h3>
      <p><strong>Branch:</strong> {po.BranchType}</p>
      <p><strong>Delivery:</strong> {po.DeliveryStatus}</p>
      <p><strong>District:</strong> {po.District}</p>
      <p><strong>Division:</strong> {po.Division}</p>
      <p><strong>Pincode:</strong> {po.Pincode}</p>
    </div>
  )
}

export default function App() {
  const [query, setQuery] = useState('New Delhi')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [results, setResults] = useState([])

  async function handleSearch(e) {
    e && e.preventDefault()
    setError(null)
    setLoading(true)
    setResults([])
    try {
      const encoded = encodeURIComponent(query.trim())
      const res = await fetch(`https://api.postalpincode.in/postoffice/${encoded}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (!Array.isArray(data) || !data[0]) throw new Error('Unexpected response')
      if (data[0].Status !== 'Success') {
        setError(data[0].Message || 'No results')
        setResults([])
      } else {
        setResults(data[0].PostOffice || [])
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Postal Info Lookup</h1>
      <form onSubmit={handleSearch} className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="City or Post Office name"
        />
        <button type="submit" disabled={loading}>Search</button>
      </form>

      {loading && <p>Loading…</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="results">
        {results.length === 0 && !loading && !error && <p>No results</p>}
        {results.map((po) => (
          <PostOfficeCard key={po.Pincode + po.Name} po={po} />
        ))}
      </div>
    </div>
  )
}
