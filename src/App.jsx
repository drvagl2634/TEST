import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        if (mounted) setProducts(data)
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to load')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  // handler passed to Navbar
  function handleSearch(q) {
    setSearchTerm(q || '')
  }

  // home handler: clear search and scroll to top
  function handleHome() {
    setSearchTerm('')
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      // ignore in non-browser contexts
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar onSearch={handleSearch} onHome={handleHome} />

      <main className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-extrabold text-center">Store</h1>
        <p className="text-center text-indigo-600 font-semibold mt-2">Buy With Web3 Wallet !</p>

        <section className="mt-10">
          {loading && (
            <div className="text-center py-12">Loading products...</div>
          )}

          {error && (
            <div className="text-center text-red-600">Error: {error}</div>
          )}

          {!loading && !error && (
            (() => {
              const q = searchTerm.trim().toLowerCase()
              const displayed = q === '' ? products : products.filter((p) => p.title.toLowerCase().includes(q))
              if (displayed.length === 0) {
                return <div className="text-center py-12">No products found for "{searchTerm}"</div>
              }

              return (
                <div className="mt-6 grid grid-cols-3 gap-8">
                  {displayed.map((p) => (
                    <article key={p.id} className="flex flex-col bg-white dark:bg-gray-800 border rounded-lg overflow-hidden shadow-sm">
                  <div className="h-80 bg-gray-100 dark:bg-gray-700 flex items-center justify-center p-6">
                    <img src={p.image} alt={p.title} className="max-h-60 object-contain" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 line-clamp-2">{p.title}</h3>
                    <div className="mt-4">
                      <span className="text-xl font-semibold">${p.price}</span>
                    </div>

                    <div className="mt-6">
                      <button className="w-full bg-black text-white px-6 py-3 rounded-md">View Details</button>
                    </div>
                  </div>
                    </article>
                  ))}
                </div>
              )
            })()
          )}
        </section>
      </main>
    </div>
  )
}

export default App
